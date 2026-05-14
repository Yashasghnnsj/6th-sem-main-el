from flask import Blueprint, request, jsonify
from backend.controllers.prediction_controller import handle_prediction
from backend.api.geocode_api import get_coordinates

prediction_bp = Blueprint("prediction", __name__)

@prediction_bp.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    if data is None:
        return jsonify({"error": "Invalid JSON payload"}), 400
    result = handle_prediction(data)
    return jsonify(result)

@prediction_bp.route("/geocode", methods=["POST"])
def geocode():
    data = request.get_json()
    if data is None:
        return jsonify({"error": "Invalid JSON payload"}), 400
    city = data.get("city")

    coords = get_coordinates(city)

    # FIX 5 — Handle error dict from get_coordinates
    if isinstance(coords, dict) and "error" in coords:
        return jsonify(coords), 404

    if not coords or coords == (None, None):
        return jsonify({"error": "City not found"}), 404

    lat, lon = coords

    return jsonify({
        "lat": lat,
        "lon": lon
    })