#!/usr/bin/env python3
"""
Simple script to run the EV Telemetry Backend
"""
from app import app

if __name__ == '__main__':
    print("🚗 Starting EV Telemetry Backend...")
    print("📡 API available at: http://127.0.0.1:5000")
    print("🔌 CORS enabled for frontend integration")
    print("📊 Dashboard: http://localhost:5173")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        app.run(debug=True, host='127.0.0.1', port=5000)
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}") 