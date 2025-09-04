from flask import Flask, render_template, request, jsonify
from datetime import datetime
import random

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/respond", methods=["POST"])
def respond():
    data = request.get_json()
    user_text = data.get("text", "").lower()
    reply = "I'm not sure how to respond to that."

    if "hello" in user_text or "hi" in user_text:
        reply = "Hello! How can I assist you today?"
    elif "time" in user_text:
        reply = f"The current time is {datetime.now().strftime('%I:%M %p')}."
    elif "joke" in user_text:
        jokes = [
            "Why did the computer go to the doctor? Because it caught a virus!",
            "Why do programmers prefer dark mode? Because light attracts bugs.",
            "Debugging is like being the detective in a crime movie where you are also the murderer."
        ]
        reply = random.choice(jokes)
    elif "who created you" in user_text:
        reply = "I was created by a student using Flask and JavaScript!"
    
    return jsonify({"answer": reply})

if __name__ == "__main__":
    app.run(debug=True)