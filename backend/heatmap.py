import tensorflow as tf
import numpy as np
import matplotlib.pyplot as plt
import cv2

from tensorflow.keras.preprocessing import image

# Load model
model = tf.keras.models.load_model("pneumonia_model.h5")

# Load image
img_path = "uploads/test.jpg"   # change image name if needed

img = image.load_img(img_path, target_size=(150, 150))

img_array = image.img_to_array(img)

img_array = np.expand_dims(img_array, axis=0)

img_array = img_array / 255.0

# Force model build
_ = model.predict(img_array)

# Last convolution layer
last_conv_layer = model.layers[0]

# Create gradient model
grad_model = tf.keras.models.Model(
    inputs=model.inputs,
    outputs=[last_conv_layer.output, model.output]
)

# Generate gradients
with tf.GradientTape() as tape:

    conv_outputs, predictions = grad_model(img_array)

    loss = predictions[:, 0]

grads = tape.gradient(loss, conv_outputs)

# Mean intensity
pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

conv_outputs = conv_outputs[0]

heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]

heatmap = tf.squeeze(heatmap)

# Normalize
heatmap = np.maximum(heatmap, 0) / np.max(heatmap)

# Load original image
img = cv2.imread(img_path)

heatmap = cv2.resize(heatmap.numpy(), (img.shape[1], img.shape[0]))

heatmap = np.uint8(255 * heatmap)

heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)

superimposed_img = heatmap * 0.4 + img

# Save output
cv2.imwrite("heatmap_output.jpg", superimposed_img)

print("Heatmap saved as heatmap_output.jpg")