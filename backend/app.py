from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
from tensorflow.keras.models import load_model

app = Flask(__name__)
CORS(app)

# -------------------------------
# 🔥 Load Model ONCE (important)
# -------------------------------
MODEL_PATH = "model/model.h5"   # adjust path if needed
model = load_model(MODEL_PATH)

# -------------------------------
# Home Route
# -------------------------------
@app.route("/")
def home():
    return "Backend running successfully 🚀"

# -------------------------------
# Prediction Route
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]

        if file.filename == "":
            return jsonify({"error": "Empty file"}), 400

        # -------------------------------
        # Image Processing
        # -------------------------------
        image = Image.open(file).convert("RGB")
        image = image.resize((224, 224))   # must match model input

        img_array = np.array(image) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        # -------------------------------
        # Model Prediction
        # -------------------------------
        pred = model.predict(img_array)[0][0]  # binary output

        # -------------------------------
        # Result Logic
        # -------------------------------
        if pred > 0.5:
            prediction = "Glaucoma Detected"
        else:
            prediction = "Normal"

        confidence = float(pred)

        # -------------------------------
        # Response
        # -------------------------------
        return jsonify({
            "prediction": prediction,
            "confidence": confidence
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# -------------------------------
# Run App
# -------------------------------
if __name__ == "__main__":
    print("Starting Flask app...")
    app.run(debug=True)