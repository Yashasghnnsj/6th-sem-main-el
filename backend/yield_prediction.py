import logging
import random
from datetime import datetime

logger = logging.getLogger(__name__)

class YieldPredictor:
    """
    A heuristic/ML-based yield predictor for crops.
    Calculates expected yield based on:
    - Base genetic potential of crop variety
    - Current DAP vs expected total lifecycle
    - Weather impacts (drought, excessive rain)
    - Disease impact logged during lifecycle
    """
    
    BASE_YIELDS = {
        "Paddy": {"base": 25.0, "unit": "q/acre"},  # quintals per acre
        "Ragi": {"base": 15.0, "unit": "q/acre"},
        "Coffee": {"base": 800.0, "unit": "kg/acre"},
        "Sugarcane": {"base": 40.0, "unit": "t/acre"}
    }

    @staticmethod
    def predict_yield(crop_name, dap, disease_history=None, weather_history=None):
        """
        Returns a predicted yield and a confidence score.
        """
        crop_data = YieldPredictor.BASE_YIELDS.get(crop_name, {"base": 20.0, "unit": "units/acre"})
        base_yield = crop_data["base"]
        
        # Apply penalties based on diseases
        disease_penalty = 0.0
        if disease_history:
            # Assume each disease incident reduces yield by 2-5%
            disease_penalty = min(0.3, len(disease_history) * 0.03)
            
        # Apply penalties for bad weather
        weather_penalty = 0.0
        if weather_history:
            # Just a heuristic for now
            bad_weather_events = len([w for w in weather_history if w.get("extreme", False)])
            weather_penalty = min(0.2, bad_weather_events * 0.05)
            
        # Add slight randomness to simulate ML variance based on DAP (higher DAP = more certain)
        # If early in the season, prediction has high variance
        variance = max(0.05, 0.3 - (dap * 0.002))
        random_factor = random.uniform(-variance, variance)
        
        final_yield = base_yield * (1.0 - disease_penalty - weather_penalty + random_factor)
        
        # Confidence increases as DAP increases
        confidence_score = min(0.95, 0.4 + (dap * 0.005))
        
        return {
            "predicted_yield": round(max(0, final_yield), 2),
            "unit": crop_data["unit"],
            "confidence_score": round(confidence_score * 100, 1),
            "factors": {
                "base_potential": base_yield,
                "disease_impact": f"-{round(disease_penalty * 100)}%",
                "weather_impact": f"-{round(weather_penalty * 100)}%"
            }
        }
