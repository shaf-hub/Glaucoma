import uuid

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
#from tensorflow.keras.models import load_model
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.layers import GlobalAveragePooling2D, Dense, Dropout
from tensorflow.keras.models import Model
import sqlite3
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# -------------------------------
# 📁 Create uploads folder
# -------------------------------
UPLOAD_FOLDER = "uploads"
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# -------------------------------
# 🧠 Load ML Model
# -------------------------------
#model = load_model("model/glaucoma_model.keras")
base_model = EfficientNetB0(weights=None, include_top=False, input_shape=(224,224,3))

x = base_model.output
x = GlobalAveragePooling2D()(x)
x = Dense(128, activation='relu')(x)
x = Dropout(0.5)(x)
output = Dense(1, activation='sigmoid')(x)

model = Model(inputs=base_model.input, outputs=output)

model.load_weights("model/glaucoma_weights.h5")

# -------------------------------
# 🗄️ Database Setup
# -------------------------------
def init_db():
    conn = sqlite3.connect("glaucoma.db")
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS reports (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT,
        prediction TEXT,
        confidence REAL,
        created_at TEXT
    )
    """)

    conn.commit()
    conn.close()

# Initialize DB on startup
init_db()

# -------------------------------
# 🔌 DB Connection
# -------------------------------
def get_db_connection():
    conn = sqlite3.connect("glaucoma.db")
    conn.row_factory = sqlite3.Row
    return conn

# -------------------------------
# 🖼️ Image Preprocessing
# -------------------------------
def preprocess_image(image):
    image = image.resize((224, 224))   # adjust if needed
    image = np.array(image) / 255.0
    image = np.expand_dims(image, axis=0)
    return image

# -------------------------------
# 🏠 Home Route
# -------------------------------
@app.route("/")
def home():
    return "Backend running ✅"

# -------------------------------
# 🔍 Prediction Route
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Get file (support both keys)
        file = request.files.get('file') or request.files.get('image')

        if file is None or file.filename == "":
            return jsonify({"error": "No file uploaded"}), 400

        # Save with unique name
        import uuid
        unique_name = str(uuid.uuid4()) + ".jpg"
        filepath = os.path.join(UPLOAD_FOLDER, unique_name)
        file.save(filepath)

        # Open & preprocess
        image = Image.open(filepath).convert("RGB")
        processed = preprocess_image(image)

        # Predict
        prediction = model.predict(processed)
        confidence = float(prediction[0][0])

        if confidence > 0.5:
            result = "Glaucoma Detected"
        else:
            result = "Normal Eye"

        # Save to DB
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO reports (filename, prediction, confidence, created_at)
            VALUES (?, ?, ?, ?)
        """, (
            unique_name,
            result,
            confidence,
            datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        ))

        conn.commit()
        conn.close()

        return jsonify({
            "prediction": result,
            "confidence": confidence
        })

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify({"error": str(e)}), 500

    # -------------------------------
    # 💾 Save to Database
    # -------------------------------
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO reports (filename, prediction, confidence, created_at)
        VALUES (?, ?, ?, ?)
    """, (
        file.filename,
        result,
        confidence,
        datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "prediction": result,
        "confidence": confidence
    })

# -------------------------------
# 📊 Get All Reports
# -------------------------------
@app.route("/reports", methods=["GET"])
def get_reports():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM reports ORDER BY created_at DESC")
    reports = cursor.fetchall()

    conn.close()

    return jsonify([dict(row) for row in reports])

# -------------------------------
# ▶ Run App
# -------------------------------
if __name__ == "__main__":
    app.run(debug=True)