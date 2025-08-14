import datetime
import random

# If your model requires some inputs, prepare them here
# Example function to simulate ML output (replace with real inference)
def get_ev_telemetry(model):
    # Example simulated predictions
    soh = round(random.uniform(90, 100), 2)  # State of Health (%)
    
    # Real implementation: soh = model.predict(input_data)
    
    return {
        "acceleration_x": round(random.uniform(0.5, 2.0), 6),
        "altitude": 60.0,
        "ambient_temp": round(random.uniform(20, 35), 1),
        "battery_current": 0.0,
        "battery_temp": round(random.uniform(30, 40), 5),
        "battery_voltage": round(random.uniform(3.5, 4.2), 3),
        "is_charging": False,
        "latitude": 12.9692,
        "longitude": 79.1559,
        "soc_percent": 100.0,
        "soh_percent": soh,
        "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "vehicle_speed": 0.0
    }
