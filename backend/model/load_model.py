import joblib

def load_ml_model():
    model = joblib.load("model/ev_model.pkl")  # Change to your model path
    return model
