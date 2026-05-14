import os
from dotenv import load_dotenv

# Load from .env file
load_dotenv()

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")
WEATHERBIT_API_KEY = os.getenv("WEATHERBIT_API_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

BASE_URL_OPENWEATHER = "https://api.openweathermap.org/data/2.5/weather"
BASE_URL_WEATHERBIT = "https://api.weatherbit.io/v2.0/history/daily"
