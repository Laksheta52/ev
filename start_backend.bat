@echo off
echo 🚗 Starting EV Telemetry Backend...
echo.
cd backend
echo 📁 Changed to backend directory
echo.
echo 📦 Installing dependencies...
pip install -r requirements.txt
echo.
echo 🚀 Starting Flask server...
python app.py
pause 