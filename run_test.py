import sys
import os

# Ensure Python can find the backend folder
sys.path.append(os.path.abspath(os.path.dirname(__file__)))

try:
    import requests
except ImportError:
    print("❌ Error: 'requests' library is not installed. Run 'pip install requests' first.")
    sys.exit(1)

try:
    from backend.llm_handler import LLMHandler
except ImportError as e:
    print(f"❌ Error importing LLMHandler: {e}")
    print("Make sure you are running this script from the parent folder of 'backend'.")
    sys.exit(1)

def run_local_test():
    print("🚀 Initializing LLMHandler...")
    
    # NOTE: If you rotated your API key (highly recommended!), pass it here:
    # handler = LLMHandler(api_key="your_new_openrouter_key")
    handler = LLMHandler() 
    
    call_id = "test-run-2026"
    user_prompt = "Say 'The Llama has landed!' and give me a 5-word fun fact."
    
    print(f"Sending prompt: '{user_prompt}'\n")
    print("Streaming Response: ", end="", flush=True)
    
    try:
        # Iterating over the generator to print tokens in real-time
        for token in handler.get_streaming_response(call_id, user_prompt):
            print(token, end="", flush=True)
            
        print("\n\n✅ Test complete! The connection to OpenRouter is working.")
        
    except Exception as e:
        print(f"\n\n❌ Test failed! Something went wrong:")
        print(f"Details: {e}")

if __name__ == "__main__":
    run_local_test()