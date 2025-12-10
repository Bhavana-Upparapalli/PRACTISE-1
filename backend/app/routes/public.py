from flask import Blueprint, jsonify
from ..models import Service

bp = Blueprint('public', __name__, url_prefix='/api')

@bp.route('/services', methods=['GET'])
def get_services():
    services = Service.query.all()
    return jsonify([{
        "id": s.id,
        "title": s.title,
        "description": s.description
    } for s in services])