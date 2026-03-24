from model.predictor import DiabetesPredictor

predictor = DiabetesPredictor(model_path='models/diabetes_pipeline.pkl')

test_data_1 = {
    'Pregnancies': 1, 'Glucose': 80, 'BloodPressure': 70,
    'SkinThickness': 20, 'Insulin': 85, 'BMI': 25.0,
    'DiabetesPedigreeFunction': 0.3, 'Age': 25
}

test_data_2 = {
    'Pregnancies': 8, 'Glucose': 180, 'BloodPressure': 90,
    'SkinThickness': 40, 'Insulin': 180, 'BMI': 35.0,
    'DiabetesPedigreeFunction': 1.2, 'Age': 50
}

print(predictor.predict(test_data_1))
print(predictor.predict(test_data_2))
