import os
import json
from flask import Flask, jsonify, request
from flask_cors import CORS
from flaskr.db import get_db

def create_app(test_config=None):
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)
    CORS(app)

    app.config.from_mapping(
        SECRET_KEY='dev',
        DATABASE=os.path.join(app.instance_path, 'flaskr.sqlite'),
    )

    if test_config is None:
        # load the instance config, if it exists, when not testing
        app.config.from_pyfile('config.py', silent=True)
    else:
        # load the test config if passed in
        app.config.from_mapping(test_config)

    # ensure the instance folder exists
    os.makedirs(app.instance_path, exist_ok=True)

    from . import db
    db.init_app(app)

    @app.route('/items', methods=['GET'])
    def get_items():
        db = get_db()
        items = db.execute(
            'select i.id, name, description from item i'
        ).fetchall()
        return json.dumps([dict(row) for row in items], indent=4)

    @app.route('/items/create', methods=['POST'])
    def create_item():
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')

        if not name:
            return jsonify({"error": "Name is required."}), 400

        db = get_db()
        db.execute(
            'INSERT INTO item (name, description) VALUES (?, ?)',
            (name, description)
        )
        db.commit()
        return jsonify({"message": "Item created successfully."}), 201

    @app.route('/items/<int:item_id>', methods=['PUT'])
    def update_item(item_id):
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')

        if not name:
            return jsonify({"error": "Name is required."}), 400

        db = get_db()
        db.execute(
            'UPDATE item SET name = ?, description = ? WHERE id = ?',
            (name, description, item_id)
        )
        db.commit()
        return jsonify({"message": "Item updated successfully."}), 200

    @app.route('/items/<int:item_id>', methods=['DELETE'])
    def delete_item(item_id):
        db = get_db()
        db.execute('DELETE FROM item WHERE id = ?', (item_id,))
        db.commit()
        return jsonify({"message": "Item deleted successfully."}), 200

    return app