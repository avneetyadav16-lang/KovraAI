from flask import Blueprint, jsonify

chat_bp = Blueprint("chat", __name__)

@chat_bp.route("/chat")
def chat():
    return jsonify({
        "reply": "Hello! I am KovraAI 🚀"
    })