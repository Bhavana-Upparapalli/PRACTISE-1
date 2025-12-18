import os
from flask import Flask, send_from_directory
from app.extensions import init_extensions,db
from app.routes import public, contact
from dotenv import load_dotenv

load_dotenv()



def create_app():
    app = Flask(__name__)



    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

    init_extensions(app)
    app.register_blueprint(public.bp)
    app.register_blueprint(contact.bp)
    with app.app_context():db.create_all()

# frontend folder path
    frontend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '../frontend'))

    @app.route('/')
    def serve_index():
        return send_from_directory(frontend_path, 'index.html')

    @app.route('/<path:filename>')
    def serve_html(filename):
        return send_from_directory(frontend_path, filename)

    @app.route('/frontend/<path:filename>')
    def serve_frontend_file(filename):
        return send_from_directory(frontend_path, filename)

    @app.route('/assets/<path:filename>')
    def serve_assets(filename):
        return send_from_directory(os.path.join(frontend_path, 'assets'),filename)
    return app