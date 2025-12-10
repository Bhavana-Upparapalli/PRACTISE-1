from flask import Blueprint, request, jsonify
from app.models import ContactRequest
from app.extensions import db

bp = Blueprint('contact', __name__, url_prefix='/api')

@bp.route('/contact', methods=['POST'])
def add_contact():
    try:
        data = request.get_json()

        contact = ContactRequest(
            full_name=data.get('full_name'),
            email=data.get('email'),
            phone=data.get('phone'),
            company=data.get('company'),
            service=data.get('service'),
            message=data.get('message')
        )

        db.session.add(contact)
        db.session.commit()

        return jsonify({"message": "Your message has been received!"}), 201

    except Exception as e:
        db.session.rollback()
        print("Error in backend:", e)
        return jsonify({"error":str(e)}), 500