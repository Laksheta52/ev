from flask import Flask, jsonify
from flask_cors import CORS
import random
import time
from datetime import datetime
import math
from ml_integration import ml_manager

app = Flask(__name__)
CORS(app)

# Simulate realistic EV data
class EVDataSimulator:
    def __init__(self):
        self.base_time = time.time()
        self.initial_soc = 85.0
        self.initial_soh = 92.0
        self.initial_lat = 40.7128  # NYC coordinates
        self.initial_lng = -74.0060
        self.initial_alt = 10.0
        
    def get_current_data(self):
        current_time = time.time()
        elapsed = current_time - self.base_time
        
        # Simulate realistic battery drain
        soc = max(0, self.initial_soc - (elapsed * 0.001))  # Slow drain
        
        # Use ML model for SOH prediction instead of simulation
        base_telemetry = {
            'battery_voltage': 307.2 + random.uniform(-5, 5) + (soc - 50) * 0.5,
            'battery_current': random.uniform(-50, -10),
            'battery_temp': 25 + random.uniform(-3, 8),
            'charging_current': 0,
            'charging_voltage': 0,
            'timestamp_seconds': elapsed,
            'battery_capacity': 75.0,
            'efficiency': random.uniform(15, 25)
        }
        
        # Get ML-enhanced data with real SOH prediction
        enhanced_data = ml_manager.get_ml_enhanced_data(base_telemetry)
        soh = enhanced_data['soh_percent']
        
        # Simulate realistic battery voltage (3.2V per cell, 96 cells = 307.2V nominal)
        battery_voltage = 307.2 + random.uniform(-5, 5) + (soc - 50) * 0.5
        
        # Simulate current based on charging status and SOC
        is_charging = soc < 20 or random.random() < 0.1  # Charge when low or randomly
        if is_charging:
            battery_current = random.uniform(10, 30)  # Charging current
        else:
            battery_current = random.uniform(-50, -10)  # Discharging current
        
        # Simulate temperature variations
        battery_temp = 25 + random.uniform(-3, 8) + (abs(battery_current) * 0.1)
        ambient_temp = 22 + random.uniform(-5, 10) + math.sin(elapsed * 0.1) * 3
        
        # Simulate vehicle movement
        speed = random.uniform(0, 80) if random.random() > 0.3 else 0
        acceleration_x = random.uniform(-0.5, 0.5) if speed > 0 else 0
        
        # Simulate GPS movement (small random walk)
        lat_change = random.uniform(-0.0001, 0.0001)
        lng_change = random.uniform(-0.0001, 0.0001)
        self.initial_lat += lat_change
        self.initial_lng += lng_change
        
        # Simulate altitude changes
        altitude = self.initial_alt + random.uniform(-2, 2)
        
        # Use ML-enhanced data for SOH and range
        ml_enhanced = ml_manager.get_ml_enhanced_data({
            'battery_voltage': battery_voltage,
            'battery_current': battery_current,
            'battery_temp': battery_temp,
            'charging_current': abs(battery_current) if is_charging else 0,
            'charging_voltage': battery_voltage if is_charging else 0,
            'timestamp_seconds': elapsed,
            'battery_capacity': 75.0,
            'efficiency': random.uniform(15, 25)
        })
        
        return {
            "timestamp": datetime.now().isoformat(),
            "soc_percent": round(soc, 1),
            "soh_percent": round(ml_enhanced['soh_percent'], 1),
            "battery_voltage": round(battery_voltage, 1),
            "battery_current": round(battery_current, 1),
            "battery_temp": round(battery_temp, 1),
            "vehicle_speed": round(speed, 1),
            "latitude": round(self.initial_lat, 6),
            "longitude": round(self.initial_lng, 6),
            "altitude": round(altitude, 1),
            "acceleration_x": round(acceleration_x, 2),
            "ambient_temp": round(ambient_temp, 1),
            "is_charging": is_charging,
            "battery_capacity": 75.0,  # kWh
            "range_estimate": round(ml_enhanced['range_estimate'], 1),  # km
            "charging_power": round(abs(battery_current) * battery_voltage / 1000, 1) if is_charging else 0,  # kW
            "efficiency": round(random.uniform(15, 25), 1),  # kWh/100km
            "trip_distance": round(random.uniform(0, 150), 1),  # km
            "trip_time": round(random.uniform(0, 120), 1),  # minutes
            "ml_model_used": ml_enhanced.get('ml_model_used', False),
            "prediction_confidence": ml_enhanced.get('prediction_confidence', 0.7)
        }

simulator = EVDataSimulator()

@app.route('/')
def home():
    return jsonify({
        "message": "EV Telemetry Backend API",
        "endpoints": {
            "/data": "Get latest EV telemetry data",
            "/health": "Health check endpoint"
        }
    })

@app.route('/data')
def get_data():
    """Get latest EV telemetry data"""
    return jsonify(simulator.get_current_data())

@app.route('/health')
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "EV Telemetry Backend"
    })

@app.route('/data/history')
def get_data_history():
    """Get historical data (last 100 points)"""
    history = []
    for i in range(100):
        # Simulate historical data with slight variations
        data = simulator.get_current_data()
        history.append(data)
    return jsonify(history)

@app.route('/ml/status')
def get_ml_status():
    """Get ML model status and information"""
    return jsonify({
        "ml_model_loaded": ml_manager.model_loaded,
        "model_type": "SoHPredictor (CNN + Transformer)",
        "input_features": 7,
        "output": "State of Health (SOH) percentage",
        "last_prediction": {
            "soh_percent": simulator.get_current_data().get('soh_percent', 0),
            "range_estimate": simulator.get_current_data().get('range_estimate', 0),
            "prediction_confidence": simulator.get_current_data().get('prediction_confidence', 0)
        },
        "model_architecture": {
            "cnn_layers": 2,
            "transformer_layers": 2,
            "attention_heads": 4,
            "embedding_dim": 64
        }
    })

@app.route('/ml/predict', methods=['POST'])
def predict_soh():
    """Make a custom SOH prediction with provided data"""
    try:
        from flask import request
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        # Use provided data for prediction
        prediction = ml_manager.predict_soh(data)
        range_estimate = ml_manager.estimate_range(
            prediction, 
            data.get('battery_capacity', 75.0),
            data.get('efficiency', 20.0)
        )
        
        return jsonify({
            "predicted_soh": round(prediction, 2),
            "estimated_range_km": round(range_estimate, 1),
            "input_data": data,
            "ml_model_used": ml_manager.model_loaded
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/route/optimize', methods=['POST'])
def optimize_route():
    """Optimize route using ML model and charging station data"""
    try:
        from flask import request
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        start = data.get('start', '')
        end = data.get('end', '')
        vehicle_data = data.get('vehicle_data', {})
        
        # Simulate route optimization (replace with real ML model)
        # This would use your trained model to optimize the route
        
        # Sample charging stations along the route
        charging_stations = [
            {"id": "1", "name": "Tesla Supercharger", "lat": 40.7589, "lng": -73.9851, "power": 250, "available": True, "connector_type": "Tesla"},
            {"id": "2", "name": "Electrify America", "lat": 40.7505, "lng": -73.9934, "power": 150, "available": True, "connector_type": "CCS"},
            {"id": "3", "name": "EVgo Station", "lat": 40.7568, "lng": -73.9745, "power": 100, "available": True, "connector_type": "CCS"}
        ]
        
        # Simulate route calculation
        normal_route = {
            "distance": 25.5,
            "duration": 45,
            "waypoints": [
                [40.7128, -74.0060],  # Start
                [40.7589, -73.9851]   # End
            ]
        }
        
        optimized_route = {
            "distance": 28.2,
            "duration": 52,
            "waypoints": [
                [40.7128, -74.0060],  # Start
                [40.7505, -73.9934],  # Charging stop 1
                [40.7589, -73.9851],  # Charging stop 2
                [40.7568, -73.9745],  # Charging stop 3
                [40.7589, -73.9851]   # End
            ],
            "charging_stops": charging_stations,
            "total_charging_time": 18,
            "energy_consumption": 5.6
        }
        
        return jsonify({
            "normal_route": normal_route,
            "optimized_route": optimized_route,
            "ml_model_used": ml_manager.model_loaded,
            "optimization_notes": "Route optimized for battery efficiency and charging station availability"
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("🚗 Starting EV Telemetry Backend...")
    print("📡 API available at: http://127.0.0.1:5000")
    print("🔌 CORS enabled for frontend integration")
    print("🤖 ML Model Integration: SOH Predictor")
    print("📊 New endpoints: /ml/status, /ml/predict, /route/optimize")
    app.run(debug=True, host='127.0.0.1', port=5000)