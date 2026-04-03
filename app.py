import os
from flask import Flask, render_template, request, jsonify
from database import db, Registration

app = Flask(__name__)
# Configure SQLite DB
basedir = os.path.abspath(os.path.dirname(__name__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'healthcare.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize DB with App
db.init_app(app)

# Create tables before first request
with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    reg_type = data.get('type')
    message = data.get('message', '')

    if not name or not email or not reg_type:
        return jsonify({"success": False, "error": "Missing required fields"}), 400

    new_registration = Registration(name=name, email=email, type=reg_type, message=message)
    db.session.add(new_registration)
    db.session.commit()

    return jsonify({"success": True, "message": "Successfully registered. We will contact you soon."})

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_message = data.get('message', '').lower()

    # Rule-based chatbot logic
    if 'register' in user_message or 'sign up' in user_message:
        reply = "You can register right here on this page! Just scroll to the 'Registration' form and fill in your details."
    elif 'volunteer' in user_message or 'help' in user_message:
        reply = "We are always looking for volunteers! Please select 'Volunteer' as your registration type in the form."
    elif 'time' in user_message or 'hours' in user_message or 'open' in user_message:
        reply = "Our support center is open 24/7. However, main office hours are 9 AM to 5 PM."
    elif 'hello' in user_message or 'hi' in user_message:
        reply = "Hello! Welcome to our Healthcare Support Center. How can I assist you today?"
    else:
        reply = "I am a simple AI assistant. I can help with information about registration, volunteering, or our hours. Please ask something related to those topics!"

    return jsonify({"reply": reply})

if __name__ == '__main__':
    # Used only for local development
    app.run(debug=True)
