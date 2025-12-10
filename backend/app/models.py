from app.extensions import db
from datetime import datetime,timedelta


class Service(db.Model):
    _tablename_ = 'service'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)


class ContactRequest(db.Model):
    _tablename_ = 'contact_request'

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(50))
    company = db.Column(db.String(150))
    service = db.Column(db.String(100))
    message = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=lambda:datetime.utcnow()+timedelta(hours=5,minutes=30))
