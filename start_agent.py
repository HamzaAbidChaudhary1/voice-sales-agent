import uvicorn
import os
import sys

# Add the current directory to sys.path so 'backend' is recognized as a package
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    print("🚀 Starting AI Voice Sales Agent...")
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
