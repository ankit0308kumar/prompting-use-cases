import random
import uuid
import time
from typing import Dict

USERS = ["user_1", "user_2", "user_3", "user_4", "user_5"]
IP_PREFIXES = ["192.168.1.", "10.0.0.", "172.16.0."]
DEVICES = ["Chrome/Win11", "Safari/iOS17", "Firefox/MacOS", "Chrome/Android14"]

def generate_mock_transaction() -> Dict:
    user_id = random.choice(USERS)
    amount = round(random.uniform(10.0, 5000.0), 2)
    
    # Occasionally generate a high-risk transaction
    if random.random() < 0.1:
        amount = round(random.uniform(8000.0, 15000.0), 2)
        
    return {
        "id": str(uuid.uuid4()),
        "userId": user_id,
        "amount": amount,
        "location": {
            "lat": random.uniform(-90, 90),
            "lon": random.uniform(-180, 180),
            "city": random.choice(["New York", "London", "Tokyo", "Berlin", "Mumbai"])
        },
        "device": {
            "id": str(uuid.uuid4())[:8],
            "type": random.choice(DEVICES),
            "ip": random.choice(IP_PREFIXES) + str(random.randint(1, 254))
        },
        "timestamp": time.time(),
        "memo": random.choice([
            "Rent Payment", "Dinner", "New Laptop", "Wire Transfer", 
            "Refund", "Gift", "Unknown Service Payment"
        ])
    }
