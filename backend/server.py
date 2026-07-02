from flask import Flask
from routes.chat import chat_bp
from routes.health import health_bp

app = Flask(__name__)

app.register_blueprint(chat_bp)
app.register_blueprint(health_bp)

@app.route("/")
def home():
    return "Welcome to KovraAI!"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)