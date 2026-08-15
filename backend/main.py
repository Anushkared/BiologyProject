from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os

from predict import predict_disease

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create uploads folder if it doesn't exist
os.makedirs("uploads", exist_ok=True)


@app.get("/")
async def health_check():
    return {
        "status": "online",
        "message": "Pneumonia Detection API is running"
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...), notes: str = Form("")):

    try:
        # Save uploaded file
        file_path = f"uploads/{file.filename}"

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Run prediction
        result = predict_disease(file_path, notes)

        print("Prediction Result:", result)

        prediction = result["prediction"]
        confidence = result["confidence"]

        # Severity calculation
        if confidence > 0.90:
            severity = "Severe"
        elif confidence > 0.70:
            severity = "Moderate"
        else:
            severity = "Mild"

        return {
            "prediction": prediction,
            "confidence": confidence,
            "severity": severity,
            "raw_probability": result["raw_probability"],
            "heatmap_image": result.get("heatmap_image"),
            "differentials": result.get("differentials", [])
        }

    except Exception as e:
        print("ERROR:", str(e))
        return {
            "error": str(e)
        }