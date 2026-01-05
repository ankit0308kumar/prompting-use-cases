import os
import google.generativeai as genai
from typing import Dict, List
import json
from dotenv import load_dotenv

load_dotenv()

# Configure GenAI
api_key = os.getenv("GOOGLE_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

SYSTEM_INSTRUCTION = """
You are a Senior Fraud Investigator at a top-tier financial institution. 
Your task is to analyze financial transactions against historical patterns and context to identify 'unknown unknown' fraud vectors.
Look for:
- Social engineering language in memos.
- Inconsistent device/IP context.
- Unusual spending patterns relative to history.
- Potential 'account takeover' markers.

Respond ONLY in JSON format:
{
  "confidence_score": 0.0 - 1.0,
  "status": "BLOCK" | "ALLOW" | "MFA",
  "reasoning": "Detailed technical explanation of the decision."
}
"""

class GeminiFraudValidator:
    def __init__(self):
        self.model = genai.GenerativeModel(
            model_name="gemini-1.5-pro",
            system_instruction=SYSTEM_INSTRUCTION
        )

    async def validate_transaction(self, tx_data: Dict, user_history: List[Dict]) -> Dict:
        prompt = f"""
        Current Transaction:
        {json.dumps(tx_data, indent=2)}

        User Historical Context (Last 5 transactions):
        {json.dumps(user_history, indent=2)}

        Analyze for fraud risk and provide a technical score.
        """
        
        try:
            response = self.model.generate_content(prompt)
            # Remove markdown formatting if present
            clean_response = response.text.strip().replace("```json", "").replace("```", "")
            return json.loads(clean_response)
        except Exception as e:
            print(f"Gemini Error: {e}")
            # Fallback logic if Gemini fails
            return {
                "confidence_score": 0.5,
                "status": "MFA",
                "reasoning": f"AI reasoning engine unavailable. Fallback to MFA. Error: {str(e)}"
            }

validator = GeminiFraudValidator()
