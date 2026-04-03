from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Registration(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    type = db.Column(db.String(20), nullable=False) # 'patient' or 'volunteer'
    message = db.Column(db.Text, nullable=True)

    def __repr__(self):
        return f'<Registration {self.name} - {self.type}>'
