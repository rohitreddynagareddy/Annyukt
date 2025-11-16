from flask import Flask, jsonify
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

@app.route('/api/agristack/<farmer_id>')
def fetch_agri_stack(farmer_id):
    time.sleep(0.8) # Simulate network delay
    return jsonify({
        "farmerId": f"UIDF-8923-{farmer_id}",
        "name": "R. Kumar",
        "location": "Nashik, Maharashtra",
        "landRecords": "Verified (2.5 Hectares, Plot 7A)",
        "cropRegistry": "Verified (Grapes, Pomegranates)",
        "consent": "Granted (KYC, Data Sharing)",
        "fpoMember": True
    })

@app.route('/api/alternativedata/<location>')
def fetch_alternative_data(location):
    time.sleep(1.2) # Simulate network delay
    return jsonify({
        "soilMoisture": "Optimal",
        "weatherForecast": "Clear (Next 7 days)",
        "pestRisk": "Moderate"
    })

@app.route('/api/creditmodel', methods=['POST'])
def run_credit_model():
    time.sleep(1) # Simulate network delay
    # In a real app, this would take agriData and altData as input
    return jsonify({
        "creditScore": 785,
        "scoreStatus": "Pre-Approved",
        "creditLimit": "₹1,50,000",
        "xaiFactors": [
            {"impact": "positive", "text": "Satellite soil moisture data (Optimal)"},
            {"impact": "positive", "text": "Verified land records (2.5 Hectares)"},
            {"impact": "positive", "text": "Consistent crop history (Grapes)"},
            {"impact": "positive", "text": "Strong FPO membership"},
            {"impact": "negative", "text": "Moderate pest risk in region"}
        ]
    })

@app.route('/api/gemini', methods=['POST'])
def call_gemini_api():
    # This is a mock, in a real app you would call the Gemini API
    time.sleep(1)
    return jsonify({
        "summary": "The farmer has a strong credit score due to optimal soil moisture, verified land records, and consistent crop history. The only minor risk factor is a moderate pest risk in the region, which we will continue to monitor."
    })


if __name__ == '__main__':
    app.run(debug=True, port=5001)
