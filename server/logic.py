import hashlib
import time
import numpy as np
from typing import List, Dict

class DeviceFingerprint:
    @staticmethod
    def generate(browser: str, hardware: str, screen: str) -> str:
        fingerprint_raw = f"{browser}|{hardware}|{screen}"
        return hashlib.sha256(fingerprint_raw.encode()).hexdigest()

class BehavioralTrustEngine:
    def __init__(self):
        # UserID -> [timestamps]
        self.user_history: Dict[str, List[float]] = {}
        # UserID -> [lat, lon]
        self.user_locations: Dict[str, List[tuple]] = {}

    def calculate_bts(self, user_id: str, amount: float, lat: float, lon: float) -> float:
        now = time.time()
        
        # Velocity Check
        if user_id not in self.user_history:
            self.user_history[user_id] = []
        
        self.user_history[user_id].append(now)
        
        # Keep only last 10 transactions for z-score like velocity check
        history = self.user_history[user_id][-10:]
        if len(history) < 2:
            return 0.1 # Baseline low risk for new users
        
        intervals = np.diff(history)
        avg_interval = np.mean(intervals)
        std_interval = np.std(intervals) if len(intervals) > 1 else 1.0
        
        # Current interval
        current_interval = now - history[-2]
        
        # Z-score-ish calculation (High score means high risk/anomaly)
        velocity_risk = 0.0
        if std_interval > 0:
            z_score = abs(current_interval - avg_interval) / std_interval
            velocity_risk = min(1.0, z_score / 5.0) # Normalize
            
        # Location Shift Check (Simplified)
        if user_id not in self.user_locations:
            self.user_locations[user_id] = []
        
        location_risk = 0.0
        if self.user_locations[user_id]:
            last_lat, last_lon = self.user_locations[user_id][-1]
            dist = np.sqrt((lat - last_lat)**2 + (lon - last_lon)**2)
            if dist > 5: # Arbitrary threshold for "far"
                location_risk = 0.5
        
        self.user_locations[user_id].append((lat, lon))
        
        # Amount Risk
        amount_risk = min(1.0, amount / 10000.0)
        
        # Final weighted BTS (Higher is more suspicious)
        final_score = (velocity_risk * 0.4) + (location_risk * 0.3) + (amount_risk * 0.3)
        return round(float(final_score), 3)
