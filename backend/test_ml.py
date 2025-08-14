#!/usr/bin/env python3
"""
Test script for ML model integration
"""
import requests
import json
import time

def test_ml_integration():
    base_url = "http://127.0.0.1:5000"
    
    print("🧪 Testing ML Model Integration...")
    print("=" * 50)
    
    # Test 1: Check ML status
    print("\n1️⃣ Testing ML Status Endpoint...")
    try:
        response = requests.get(f"{base_url}/ml/status")
        if response.status_code == 200:
            status_data = response.json()
            print(f"✅ ML Status: {status_data['ml_model_loaded']}")
            print(f"📊 Model Type: {status_data['model_type']}")
            print(f"🔢 Input Features: {status_data['input_features']}")
            print(f"🎯 Output: {status_data['output']}")
        else:
            print(f"❌ ML Status failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing ML status: {e}")
    
    # Test 2: Check main data endpoint
    print("\n2️⃣ Testing Main Data Endpoint...")
    try:
        response = requests.get(f"{base_url}/data")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Data received successfully")
            print(f"🔋 SOH: {data.get('soh_percent', 'N/A')}%")
            print(f"📏 Range Estimate: {data.get('range_estimate', 'N/A')} km")
            print(f"🤖 ML Model Used: {data.get('ml_model_used', 'N/A')}")
            print(f"🎯 Confidence: {data.get('prediction_confidence', 'N/A')}")
        else:
            print(f"❌ Data endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing data endpoint: {e}")
    
    # Test 3: Test custom prediction
    print("\n3️⃣ Testing Custom Prediction...")
    try:
        test_data = {
            "battery_voltage": 310.0,
            "battery_current": -25.0,
            "battery_temp": 28.0,
            "charging_current": 0,
            "charging_voltage": 0,
            "timestamp_seconds": 3600,
            "battery_capacity": 75.0,
            "efficiency": 20.0
        }
        
        response = requests.post(f"{base_url}/ml/predict", json=test_data)
        if response.status_code == 200:
            prediction = response.json()
            print(f"✅ Custom prediction successful")
            print(f"🔋 Predicted SOH: {prediction.get('predicted_soh', 'N/A')}%")
            print(f"📏 Estimated Range: {prediction.get('estimated_range_km', 'N/A')} km")
        else:
            print(f"❌ Custom prediction failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing custom prediction: {e}")
    
    print("\n" + "=" * 50)
    print("🏁 ML Integration Test Complete!")

if __name__ == "__main__":
    print("🚀 Starting ML Integration Test...")
    print("Make sure the backend is running on port 5000")
    print("Press Enter to continue...")
    input()
    
    test_ml_integration() 