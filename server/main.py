import asyncio
import json
import logging
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from generator import generate_mock_transaction
from logic import BehavioralTrustEngine

app = FastAPI(title="Antigravity Fraud Detection API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

from ai.validator import validator

engine = BehavioralTrustEngine()
user_tx_history = {} # UserID -> [tx_data]

@app.get("/")
async def root():
    return {"status": "online", "message": "Fraud Detection API is running"}

@app.websocket("/stream")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    logging.info("Client connected to stream")
    try:
        while True:
            # Generate transaction
            tx = generate_mock_transaction()
            user_id = tx["userId"]
            
            # Keep history
            if user_id not in user_tx_history:
                user_tx_history[user_id] = []
            
            # Calculate BTS
            bts = engine.calculate_bts(
                user_id, 
                tx["amount"], 
                tx["location"]["lat"], 
                tx["location"]["lon"]
            )
            tx["bts"] = bts
            
            # Decision Engine logic
            if bts > 0.5:
                # Trigger Gemini for high-risk
                history = user_tx_history[user_id][-5:]
                ai_decision = await validator.validate_transaction(tx, history)
                tx["ai_decision"] = ai_decision
                tx["status"] = ai_decision["status"] + "ED" if ai_decision["status"] != "MFA" else "FLAGGED"
                tx["reasoning"] = ai_decision["reasoning"]
            else:
                tx["ai_decision"] = None
                tx["status"] = "APPROVED"
                tx["reasoning"] = "Low BTS (Behavioral Trust Score). Historically consistent."

            # Update history AFTER validation to avoid recursive logic in current validation
            user_tx_history[user_id].append(tx)
            
            # Send to frontend
            await websocket.send_text(json.dumps(tx))
            
            # Wait for next transaction simulation
            await asyncio.sleep(random.uniform(2.0, 4.0)) # Slightly slower for readability
    except WebSocketDisconnect:
        logging.info("Client disconnected")
    except Exception as e:
        logging.error(f"Error in stream: {e}")

if __name__ == "__main__":
    import uvicorn
    import random # Need random for sleep
    uvicorn.run(app, host="0.0.0.0", port=8000)
