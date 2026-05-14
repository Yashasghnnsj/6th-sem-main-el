import sqlite3
import json
import uuid
from pathlib import Path
from datetime import datetime

DB_PATH = Path(__file__).parent / "data" / "krishisync.db"
DB_PATH.parent.mkdir(parents=True, exist_ok=True)

def get_db():
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()
    
    # Users table
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT,
            language TEXT,
            region TEXT,
            preferences TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Farms table (One user can have multiple farms/crops)
    c.execute('''
        CREATE TABLE IF NOT EXISTS farms (
            id TEXT PRIMARY KEY,
            user_id TEXT,
            crop_name TEXT,
            variety TEXT,
            planting_date TEXT,
            soil_type TEXT,
            area_acres REAL,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    ''')
    
    # Daily Logs (Tracking farmer actions and issues per farm)
    c.execute('''
        CREATE TABLE IF NOT EXISTS daily_logs (
            id TEXT PRIMARY KEY,
            farm_id TEXT,
            log_date TEXT,
            dap INTEGER,
            actions_completed TEXT,
            disease_notes TEXT,
            weather_data TEXT,
            FOREIGN KEY(farm_id) REFERENCES farms(id)
        )
    ''')
    
    conn.commit()
    conn.close()

def get_or_create_user(user_id="default_user", name="Farmer", language="EN", region="Karnataka"):
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM users WHERE id=?", (user_id,))
    user = c.fetchone()
    
    if not user:
        prefs = json.dumps({"theme": "light", "notifications": True})
        c.execute(
            "INSERT INTO users (id, name, language, region, preferences) VALUES (?, ?, ?, ?, ?)",
            (user_id, name, language, region, prefs)
        )
        conn.commit()
        c.execute("SELECT * FROM users WHERE id=?", (user_id,))
        user = c.fetchone()
        
    conn.close()
    return dict(user)

def create_farm(user_id, crop_name, variety, planting_date, soil_type, area_acres):
    conn = get_db()
    c = conn.cursor()
    farm_id = f"farm_{uuid.uuid4().hex[:8]}"
    
    c.execute(
        "INSERT INTO farms (id, user_id, crop_name, variety, planting_date, soil_type, area_acres) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (farm_id, user_id, crop_name, variety, planting_date, soil_type, area_acres)
    )
    conn.commit()
    conn.close()
    return farm_id

def get_user_farms(user_id):
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM farms WHERE user_id=?", (user_id,))
    farms = [dict(row) for row in c.fetchall()]
    conn.close()
    return farms

def log_daily_activity(farm_id, log_date, dap, actions, diseases, weather):
    conn = get_db()
    c = conn.cursor()
    log_id = f"log_{uuid.uuid4().hex[:8]}"
    
    c.execute(
        "INSERT INTO daily_logs (id, farm_id, log_date, dap, actions_completed, disease_notes, weather_data) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (log_id, farm_id, log_date, dap, json.dumps(actions), json.dumps(diseases), json.dumps(weather))
    )
    conn.commit()
    conn.close()
    return log_id

def get_farm_logs(farm_id):
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM daily_logs WHERE farm_id=? ORDER BY log_date DESC", (farm_id,))
    logs = [dict(row) for row in c.fetchall()]
    conn.close()
    return logs

# Run initialization when imported
init_db()
