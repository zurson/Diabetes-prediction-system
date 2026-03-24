from flask import Flask, request, jsonify
from flask_eureka import Eureka
from flask_eureka.eureka import eureka_bp
from model.predictor import DiabetesPredictor
import os

PORT = 5000

# ---- FIX flask_eureka for Windows ----
import flask_eureka.hostinfo
def fixed_ipv4(self):
    import socket
    return socket.gethostbyname(socket.gethostname())
flask_eureka.hostinfo.HostInfo.ipv4 = fixed_ipv4
# ----------------------------------------

app = Flask(__name__)

# ---- EUREKA CONFIG ----
app.config['SERVICE_NAME'] = os.getenv("SERVICE_NAME", "flask-app")
app.config['EUREKA_SERVICE_URL'] = os.getenv("EUREKA_CLIENT_SERVICEURL_DEFAULTZONE", "http://localhost:8761/eureka")
app.config['EUREKA_INSTANCE_PORT'] = int(os.getenv("EUREKA_INSTANCE_PORT", PORT))
app.config['EUREKA_INSTANCE_HOSTNAME'] = os.getenv("EUREKA_INSTANCE_HOSTNAME", "localhost")
app.config['EUREKA_HOME_PAGE_URL'] = f"http://{app.config['EUREKA_INSTANCE_HOSTNAME']}:{app.config['EUREKA_INSTANCE_PORT']}"

eureka = Eureka(app)
eureka.register_service(name=app.config['SERVICE_NAME'])
app.register_blueprint(eureka_bp)

# ---- MODEL ----
predictor = DiabetesPredictor(model_path='models/diabetes_pipeline.pkl')

# ---- ROUTES ----
@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Diabetes Prediction Service is running"})


@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        print(">>> RAW DATA FROM REQUEST:", data)

        result = predictor.predict(data)

        print(">>> RESULT RETURNED:", result)
        return jsonify(result)


    except ValueError as ve:
        return jsonify({'error': str(ve)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("EUREKA_INSTANCE_PORT", 5000)))

