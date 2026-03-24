import joblib
import pandas as pd


class DiabetesPredictor:
    def __init__(self, model_path: str):
        try:
            self.model = joblib.load(model_path)
            print("Model pipeline loaded successfully!")
        except Exception as e:
            raise RuntimeError(f"Error loading model: {e}")

    def validate_input(self, data: dict) -> pd.DataFrame:
        expected_fields = {
            'Pregnancies': int,
            'Glucose': (int, float),
            'BloodPressure': (int, float),
            'SkinThickness': (int, float),
            'Insulin': (int, float),
            'BMI': (int, float),
            'DiabetesPedigreeFunction': (int, float),
            'Age': (int, float)
        }

        # Checking for missing fields
        missing = [f for f in expected_fields if f not in data]
        if missing:
            raise ValueError(f"Missing fields: {missing}")

        # Data types validation
        for field, expected_type in expected_fields.items():
            value = data[field]
            if not isinstance(value, expected_type):
                try:
                    data[field] = float(value)
                except (ValueError, TypeError):
                    raise ValueError(f"Invalid value for field '{field}': {value}")

        return pd.DataFrame([data])

    def predict(self, data: dict) -> dict:
        df = pd.DataFrame([data])
        prediction = int(self.model.predict(df)[0])
        proba = self.model.predict_proba(df)[0].tolist()

        return {
            "prediction": prediction,
            "probability": proba
        }