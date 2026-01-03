import numpy as np
from flask import Flask, request, jsonify
import pandas as pd
from sklearn.ensemble import RandomForestRegressor

app = Flask(__name__)

model = None  # global model

# ---------- TRAIN ----------
@app.route("/train", methods=["POST"])
def train():
    global model
    print("Headers: \n", request.headers)
    payload = request.get_json()
    print("RAW PAYLOAD: \n", payload)
    if payload is None:
        return jsonify({"message": "No payload received"}), 400

    data = payload["data"]   # [][]
    print("DATA: ",data)
    if data is None:
        return jsonify({"message": "No data received"}), 400


    X = [row[:-1] for row in data]  # features
    y = [row[-1] for row in data]   # target

    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X, y)

    return jsonify({"status": "model trained"})


# ---------- PREDICT BATCH ----------
@app.route("/predict/batch", methods=["POST"])
def predict_batch():
    # list=[];
    if model is None:
        return jsonify({"error": "model not trained"}), 400

    payload = request.get_json()
    features = payload["featuresArray"]  # [][]

    preds = model.predict(features)
    print("PREDICTION RESULTS: \n", preds)
    print(preds.shape,type(preds))

    return jsonify({"predictions": preds.tolist()})



# ---------- PREDICT SINGLE ----------
@app.route("/predict/single", methods=["POST"])
def predict_single():
    if model is None:
        return jsonify({"error": "model not trained"}), 400

    payload = request.get_json()
    features = [payload["data"]]  # [] → [[]]

    pred = model.predict(features)[0]

    return jsonify({"prediction": float(pred)})


if __name__ == "__main__":
    app.run(port=5000)
