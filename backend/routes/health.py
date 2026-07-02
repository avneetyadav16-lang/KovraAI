from flask import Blueprint, jsonify

health_bp = Blueprint("health", __name__)

@health_bp.route("/health")
def health():
    return jsonify({
        "status": "online",
        "app": "KovraAI",
        "version": "1.0"
    })