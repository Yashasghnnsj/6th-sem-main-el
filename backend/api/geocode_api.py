import sys
import os

# 🔥 ADD THIS FIRST
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

import requests
from config.settings import OPENWEATHER_API_KEY


def get_coordinates(city):
    try:
        url = f"http://api.openweathermap.org/geo/1.0/direct?q={city},IN&limit=5&appid={OPENWEATHER_API_KEY}"
        res = requests.get(url, timeout=10).json()

        # Safe debug print (avoids Windows cp1252 encoding crashes on Unicode city names)
        try:
            print("Geocode response:", res)
        except (UnicodeEncodeError, UnicodeDecodeError):
            print("Geocode response: [contains non-ASCII chars, got", len(res), "results]")

        if not res:
            return {"error": "Only Indian cities are supported. Please enter a city in India."}

        # 🔥 FILTER: exact match + India only
        for place in res:
            if place["country"] == "IN" and city.lower() in place["name"].lower():
                return place["lat"], place["lon"]

        # 🔥 fallback → first Indian result
        for place in res:
            if place["country"] == "IN":
                return place["lat"], place["lon"]

        # FIX 5 — No Indian city found: return error dict
        return {"error": "Only Indian cities are supported. Please enter a city in India."}

    except Exception as e:
        print("Geocode error:", e)
        return {"error": f"Geocoding service error: {str(e)}"}