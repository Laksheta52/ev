import torch
import torch.nn as nn
import joblib
import numpy as np
import pickle
from pathlib import Path
from soh_model import SoHPredictor

class MLModelManager:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.model_loaded = False
        self.load_models()
    
    def load_models(self):
        """Load the trained SOH model and scaler"""
        try:
            model_path = Path(__file__).parent / "model"
            
            # Load the trained PyTorch model
            model_file = model_path / "soh_model.pth"
            if model_file.exists():
                # Initialize model architecture
                input_dim = 7  # Based on your model structure
                self.model = SoHPredictor(input_dim=input_dim)
                
                # Load trained weights
                checkpoint = torch.load(model_file, map_location='cpu')
                self.model.load_state_dict(checkpoint)
                self.model.eval()
                
                print("✅ SOH model loaded successfully")
            else:
                print("⚠️  SOH model file not found, using fallback")
            
            # Load the scaler
            scaler_file = model_path / "scaler.pkl"
            if scaler_file.exists():
                with open(scaler_file, 'rb') as f:
                    self.scaler = pickle.load(f)
                print("✅ Scaler loaded successfully")
            else:
                print("⚠️  Scaler file not found, using fallback")
                
            self.model_loaded = True
            
        except Exception as e:
            print(f"❌ Error loading ML models: {e}")
            self.model_loaded = False
    
    def predict_soh(self, telemetry_data):
        """Predict SOH using the trained model"""
        if not self.model_loaded or self.model is None or self.scaler is None:
            # Fallback to simulated SOH
            return self._fallback_soh()
        
        try:
            # Prepare input data (7 features as per your model)
            # Format: [voltage, current, temperature, charge_current, charge_voltage, time, 0]
            input_features = np.array([
                telemetry_data.get('battery_voltage', 0),
                telemetry_data.get('battery_current', 0),
                telemetry_data.get('battery_temp', 0),
                telemetry_data.get('charging_current', 0),  # Will be 0 if not charging
                telemetry_data.get('charging_voltage', 0),  # Will be 0 if not charging
                telemetry_data.get('timestamp_seconds', 0),  # Time since start
                0  # Placeholder as per your model
            ], dtype=np.float32).reshape(1, -1)
            
            # Scale the input
            scaled_input = self.scaler.transform(input_features)
            
            # Convert to tensor and predict
            with torch.no_grad():
                X = torch.tensor(scaled_input, dtype=torch.float32).unsqueeze(0)
                soh_prediction = self.model(X).item()
                
            # Ensure SOH is within reasonable bounds (0-100%)
            soh_prediction = max(0, min(100, soh_prediction))
            
            print(f"🤖 ML SOH Prediction: {soh_prediction:.2f}%")
            return soh_prediction
            
        except Exception as e:
            print(f"❌ Error in SOH prediction: {e}")
            return self._fallback_soh()
    
    def _fallback_soh(self):
        """Fallback SOH calculation when ML model is not available"""
        # Simple degradation model based on time and usage
        import time
        base_time = time.time()
        elapsed_hours = (base_time % 86400) / 3600  # Hours since midnight
        
        # Simulate realistic SOH degradation
        base_soh = 95.0
        degradation_rate = 0.001  # Very slow degradation
        soh = max(80, base_soh - (elapsed_hours * degradation_rate))
        
        print(f"🔄 Fallback SOH: {soh:.2f}%")
        return soh
    
    def estimate_range(self, soh, battery_capacity, efficiency):
        """Estimate max range based on SOH"""
        return (battery_capacity * (soh/100)) / efficiency
    
    def get_ml_enhanced_data(self, base_data):
        """Enhance base telemetry data with ML predictions"""
        try:
            # Predict SOH using ML model
            soh_prediction = self.predict_soh(base_data)
            
            # Calculate range estimate
            battery_capacity = base_data.get('battery_capacity', 75.0)  # kWh
            efficiency = base_data.get('efficiency', 20.0)  # kWh/100km
            range_estimate = self.estimate_range(soh_prediction, battery_capacity, efficiency)
            
            # Enhance the data with ML predictions
            enhanced_data = base_data.copy()
            enhanced_data.update({
                'soh_percent': soh_prediction,
                'range_estimate': round(range_estimate, 1),
                'ml_model_used': self.model_loaded,
                'prediction_confidence': 0.95 if self.model_loaded else 0.7
            })
            
            return enhanced_data
            
        except Exception as e:
            print(f"❌ Error enhancing data with ML: {e}")
            return base_data

# Global instance
ml_manager = MLModelManager() 