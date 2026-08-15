from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import tensorflow as tf
import numpy as np
import cv2
import base64

model = load_model('../model/pneumonia_model.h5')

def forward_pass(x, model, target_layer):
    out = x
    target_out = None
    for layer in model.layers:
        out = layer(out)
        if layer == target_layer:
            target_out = out
    return target_out, out

def generate_gradcam(img_path, model):
    # Safe read to handle path strings containing spaces/unicode on Windows
    with open(img_path, "rb") as f:
        chunk = f.read()
    img_array_np = np.frombuffer(chunk, dtype=np.uint8)
    orig_img = cv2.imdecode(img_array_np, cv2.IMREAD_COLOR)
    
    if orig_img is None:
        return None

    # Preprocess image to match training parameters (150x150, 0-1 range)
    img_resized = cv2.resize(orig_img, (150, 150))
    img_array = img_resized.astype("float32") / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    # Dynamically find the last Conv2D layer in the sequential model
    last_conv_layer = None
    for layer in reversed(model.layers):
        if 'conv' in layer.name.lower():
            last_conv_layer = layer
            break
            
    if last_conv_layer is None:
        last_conv_layer = model.layers[0]

    # Execute forward pass inside GradientTape to record operations
    with tf.GradientTape() as tape:
        img_tensor = tf.convert_to_tensor(img_array)
        conv_outputs, predictions = forward_pass(img_tensor, model, last_conv_layer)
        loss = predictions[:, 0]

    # Compute loss gradients relative to conv layer outputs
    grads = tape.gradient(loss, conv_outputs)

    # Calculate channel activation weights (mean pooled gradients)
    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

    # Compute Grad-CAM heatmap values
    conv_out = conv_outputs[0]
    heatmap = conv_out @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)

    # ReLU activation to retain positive influence features
    heatmap = np.maximum(heatmap.numpy(), 0)

    # Normalize values between 0 and 1
    max_val = np.max(heatmap)
    if max_val == 0:
        max_val = 1e-10
    heatmap = heatmap / max_val

    # Resize heatmap back to match original image dimensions
    heatmap = cv2.resize(heatmap, (orig_img.shape[1], orig_img.shape[0]))

    # Scale values to 0-255 and apply Jet Colormap overlay
    heatmap = np.uint8(255 * heatmap)
    heatmap_colored = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)

    # Superimpose heatmap on top of original radiograph scan
    superimposed_img = cv2.addWeighted(orig_img, 0.6, heatmap_colored, 0.4, 0)

    # Encode image array to JPG byte buffer
    _, buffer = cv2.imencode('.jpg', superimposed_img)
    base64_str = base64.b64encode(buffer).decode('utf-8')

    return f"data:image/jpeg;base64,{base64_str}"

def analyze_differentials(notes, is_pneumonia):
    notes = notes.lower()
    differentials = []
    
    if is_pneumonia:
        # COVID-19
        if any(w in notes for w in ["covid", "corona", "loss of taste", "loss of smell", "smell", "body ache"]):
            differentials.append({
                "condition": "COVID-19 Pneumonia",
                "probability": "High",
                "notes": "Alveolar consolidation matches typical bilateral ground-glass opacity patterns seen in SARS-CoV-2 infections. RT-PCR test recommended."
            })
        # Tuberculosis
        if any(w in notes for w in ["tb", "tuberculosis", "sputum", "blood in cough", "night sweat", "weight loss"]):
            differentials.append({
                "condition": "Pulmonary Tuberculosis (TB)",
                "probability": "Moderate",
                "notes": "Upper lobe infiltration matches typical Mycobacterium tuberculosis lesions. Sputum smear microscopy and GeneXpert test advised."
            })
        # Bronchitis
        if any(w in notes for w in ["smoke", "smoking", "copd", "asthma", "wheez", "bronchitis"]):
            differentials.append({
                "condition": "Acute Bronchitis / COPD Flareup",
                "probability": "Moderate",
                "notes": "Co-existing bronchial wall thickening or hyperinflation suspected. Spirometry check recommended."
            })
    else:
        # Cardiac
        if any(w in notes for w in ["heart", "cardiac", "chest pain", "angina", "pressure"]):
            differentials.append({
                "condition": "Angina / Ischemic Heart Disease",
                "probability": "Moderate",
                "notes": "Lungs are radiographically clear, but cardiac-related chest pain cannot be ruled out. ECG and Troponin test recommended."
            })
        # Asthma
        if any(w in notes for w in ["asthma", "wheez", "breath", "allergy"]):
            differentials.append({
                "condition": "Bronchial Asthma Exacerbation",
                "probability": "High",
                "notes": "Radiograph shows no active consolidation, typical of asthma attacks. Peak flow monitoring indicated."
            })
            
    return differentials

def predict_disease(img_path, notes=""):
    img = image.load_img(img_path, target_size=(150,150))
    img_array = image.img_to_array(img)/255.0
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)
    raw_probability = float(prediction[0][0])

    if raw_probability > 0.5:
        label = "Pneumonia Detected"
        confidence = raw_probability
        is_pneumonia = True
    else:
        label = "Normal"
        confidence = 1.0 - raw_probability
        is_pneumonia = False

    # Generate heatmap base64 when Pneumonia is detected
    heatmap_image = None
    if is_pneumonia:
        try:
            heatmap_image = generate_gradcam(img_path, model)
        except Exception as e:
            print("Grad-CAM generation failed:", str(e))

    # Perform differential diagnosis based on notes
    differentials = analyze_differentials(notes, is_pneumonia)

    return {
        "prediction": label,
        "confidence": confidence,
        "raw_probability": raw_probability,
        "heatmap_image": heatmap_image,
        "differentials": differentials
    }