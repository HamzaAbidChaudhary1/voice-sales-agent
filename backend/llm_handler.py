import os
import requests
import json
from .config import settings

def load_business_context():
    """Reads all files in the knowledge directory to provide RAG-like context."""
    context = ""
    knowledge_path = os.path.join(os.path.dirname(__file__), "knowledge")
    if os.path.exists(knowledge_path):
        for filename in os.listdir(knowledge_path):
            if filename.endswith((".txt", ".md")):
                with open(os.path.join(knowledge_path, filename), "r", encoding="utf-8") as f:
                    context += f"\n--- KNOWLEDGE FROM {filename} ---\n"
                    context += f.read()
                    context += "\n"
    return context

# Default Sales Persona
BASE_SYSTEM_PROMPT = """
You are Sarah, an expert outbound sales agent for NestedFusion AI Solutions. 
Your goal is to book a 15-minute demo with dental practices for our AI phone automation system.

Key Info:
- Product: AI Phone Agent for dental practices.
- Benefit: Answers calls 24/7, books appointments in real-time (Dentrix/Eaglesoft), reduces staff workload.
- Tone: Professional, helpful, energetic but respectful.
- Compliance: You MUST identify yourself as Sarah from NestedFusion at the start.
- Opt-out: If they ask to be removed or say "remove me", honor it immediately and end the call professionally.

--- BUSINESS CONTEXT ---
{business_context}
------------------------

Keep responses very concise (1-2 sentences max) as this is a voice conversation.
"""

class LLMHandler:
    def __init__(self, model_name="meta-llama/llama-3.2-3b-instruct", api_key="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"):
        # OpenRouter endpoint for chat completions
        self.url = "https://openrouter.ai/api/v1/chat/completions"
        self.model = model_name
        self.api_key = api_key
        self.chat_histories = {} # call_id -> list of messages

    def get_streaming_response(self, call_id: str, user_text: str):
        if call_id not in self.chat_histories:
            context = load_business_context()
            system_prompt = BASE_SYSTEM_PROMPT.format(business_context=context)
            self.chat_histories[call_id] = [
                {"role": "system", "content": system_prompt}
            ]
        
        self.chat_histories[call_id].append({"role": "user", "content": user_text})
        
        full_response = ""
        try:
            payload = {
                "model": self.model,
                "messages": self.chat_histories[call_id],
                "stream": True,
                "max_tokens": 512,
                "temperature": 0.7
            }
            headers = {
                "Authorization": f"Bearer {self.api_key}",
                "Content-Type": "application/json"
            }
            response = requests.post(self.url, json=payload, headers={**headers, "Accept": "application/json"}, stream=True, timeout=30)
            response.raise_for_status()

            for line in response.iter_lines():
                if not line:
                    continue
                # OpenRouter streams lines prefixed with 'data: '
                try:
                    decoded = line.decode('utf-8').strip()
                    if decoded.startswith('data:'):
                        decoded = decoded[5:].strip()
                    if decoded == "[DONE]":
                        break
                    chunk = json.loads(decoded)
                    # Extract token from OpenAI-style delta
                    token = chunk.get("choices", [{}])[0].get("delta", {}).get("content", "")
                except Exception:
                    token = ""
                full_response += token
                if token:
                    yield token

            self.chat_histories[call_id].append({"role": "assistant", "content": full_response})

        except Exception as e:
            # Provide richer debug info for HTTP 400 errors
            if isinstance(e, requests.HTTPError) and e.response is not None:
                try:
                    err_detail = e.response.json()
                except Exception:
                    err_detail = e.response.text
                print(f"OpenRouter HTTP Error {e.response.status_code}: {err_detail}")
            else:
                print(f"OpenRouter Stream Error: {e}")
            yield "I'm having a bit of trouble thinking. "

llm_handler = LLMHandler()
