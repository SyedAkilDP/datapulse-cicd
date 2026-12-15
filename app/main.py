
from flask import Flask, jsonify, request, render_template
from app.validator import validate_data

app = Flask(__name__)


@app.get("/")
def home():
    return jsonify({
        "application": "DataPulse",
        "description": "Data Quality Validation Application",
        "version": "1.0.0"
    })


@app.get("/health")
def health():
    return jsonify({
        "status": "healthy"
    }), 200


@app.post("/validate")
def validate():
    data = request.get_json(silent=True)

    if not isinstance(data, list):
        return jsonify({
            "error": "Input must be a list of records"
        }), 400

    if not all(isinstance(record, dict) for record in data):
        return jsonify({
            "error": "Each record must be an object"
        }), 400

    result = validate_data(data)

    return jsonify(result), 200
@app.get("/dashboard")
def dashboard():
    return render_template("index.html")

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
