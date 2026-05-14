import os
import base64
import json
import requests
from flask import Blueprint, render_template, request, jsonify
from backend.services.calendar_service import generate_calendar
from backend.services.economics_service import estimate_economics

main_bp = Blueprint("main", __name__)

@main_bp.route("/")
def home():
    return render_template("index.html")

@main_bp.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@main_bp.route("/explore")
def explore():
    return render_template("explore.html")

@main_bp.route("/result")
def result():
    return render_template("result.html")

@main_bp.route("/features")
def features():
    return render_template("features.html")

@main_bp.route("/about")
def about():
    return render_template("about.html")

@main_bp.route("/contact")
def contact():
    return render_template("contact.html")

@main_bp.route("/calendar")
def calendar():
    return render_template("calendar.html")


# ── Calendar API Endpoint ─────────────────────────────────────────
@main_bp.route("/api/calendar")
def api_calendar():
    crop = request.args.get("crop", "rice")
    city = request.args.get("city", "")
    milestones = generate_calendar(crop, city)
    return jsonify(milestones)


# ── Economics API Endpoint ────────────────────────────────────────
@main_bp.route("/api/economics", methods=["POST"])
def api_economics():
    try:
        data = request.get_json()
        if data is None:
            return jsonify({"error": "Invalid JSON payload"}), 400
        crop = data.get("crop", "rice")
        yield_val = float(data.get("yield", 1.0))
        area = float(data.get("area", 1.0))
        result = estimate_economics(crop, yield_val, area)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ── AI Chat Endpoint ──────────────────────────────────────────────
@main_bp.route("/api/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        if data is None:
            return jsonify({"reply": "Invalid JSON payload"}), 400
        user_message = data.get("message", "")
        ctx = data.get("context", {})

        if not user_message:
            return jsonify({"reply": "Please enter a message."}), 400

        selected_crop = ctx.get("selected_crop", "N/A")
        yield_val = ctx.get("yield", "N/A")
        risk = ctx.get("risk", "N/A")
        city = ctx.get("city", "N/A")
        top_crops = ctx.get("top_crops", [])

        crop_names = ", ".join(
            [c["crop"] if isinstance(c, dict) else str(c) for c in top_crops]
        ) if top_crops else "N/A"

        system_prompt = (
            f"You are an expert Indian agricultural advisor. "
            f"The farmer's current prediction shows: "
            f"Recommended crop: {selected_crop}, "
            f"Predicted yield: {yield_val} t/ha, "
            f"Climate risk: {risk}, "
            f"Location: {city}, "
            f"Other crop options: {crop_names}. "
            f"Answer questions concisely in 2-4 sentences. "
            f"Focus on practical farming advice."
        )

        # OpenRouter API call
        headers = {
            "Authorization": f"Bearer {os.getenv('GEMINI_API_KEY')}",
            "Content-Type": "application/json"
        }
        payload = {
            "model": "google/gemini-2.0-flash-001",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message}
            ]
        }
        response = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        data = response.json()
        reply = data["choices"][0]["message"]["content"]
        return jsonify({"reply": reply})

    except Exception as e:
        return jsonify({"reply": f"Something went wrong: {str(e)}"}), 500


# ── Leaf Disease Diagnosis (Gemini Vision) ────────────────────────
@main_bp.route("/api/diagnose-image", methods=["POST"])
def diagnose_image():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image file uploaded. Use field name 'image'."}), 400

        file = request.files["image"]
        if file.filename == "":
            return jsonify({"error": "Empty filename."}), 400

        image_bytes = file.read()
        if len(image_bytes) > 10 * 1024 * 1024:
            return jsonify({"error": "Image too large. Maximum 10 MB."}), 400

        image_b64 = base64.b64encode(image_bytes).decode("utf-8")

        mime_map = {
            "jpg": "image/jpeg", "jpeg": "image/jpeg",
            "png": "image/png", "webp": "image/webp", "gif": "image/gif"
        }
        ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else "jpg"
        mime_type = mime_map.get(ext, "image/jpeg")

        # OpenRouter Vision API call
        headers = {
            "Authorization": f"Bearer {os.getenv('GEMINI_API_KEY')}",
            "Content-Type": "application/json"
        }
        prompt = (
            "You are an expert plant pathologist specialising in Indian agriculture. "
            "Analyse this leaf/plant image and diagnose any disease present.\n\n"
            "Return your response STRICTLY as a JSON object with these exact keys:\n"
            '{\n'
            '  "disease": "Name of the disease (or \'Healthy\' if no disease found)",\n'
            '  "crop": "Identified crop name",\n'
            '  "severity": "Low | Moderate | High | Severe",\n'
            '  "symptoms": "Describe the visible symptoms in 2-3 sentences",\n'
            '  "treatment": "Recommend specific treatment with product names and dosages",\n'
            '  "confidence_note": "Brief note about diagnosis confidence and any caveats"\n'
            '}\n\n'
            "Return ONLY the JSON object, no markdown fences, no extra text."
        )
        payload = {
            "model": "google/gemini-2.0-flash-001",
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {"type": "image_url", "image_url": {"url": f"data:{mime_type};base64,{image_b64}"}}
                    ]
                }
            ]
        }
        response = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=payload, timeout=60)
        response.raise_for_status()
        data = response.json()
        raw = data["choices"][0]["message"]["content"].strip()
        if raw.startswith("```"):
            raw = raw.split("\n", 1)[-1]
        if raw.endswith("```"):
            raw = raw.rsplit("```", 1)[0]
        raw = raw.strip()

        result = json.loads(raw)

        for key in ["disease", "crop", "severity", "symptoms", "treatment", "confidence_note"]:
            if key not in result:
                result[key] = "Not determined"

        return jsonify(result)

    except json.JSONDecodeError:
        raw_text = locals().get('raw', "Could not parse AI response.")
        return jsonify({
            "disease": "Analysis incomplete",
            "crop": "Unknown",
            "severity": "Unknown",
            "symptoms": raw_text,
            "treatment": "Please try again with a clearer image.",
            "confidence_note": "The AI response was not in expected format."
        })
    except Exception as e:
        return jsonify({"error": f"Diagnosis failed: {str(e)}"}), 500