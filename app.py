
from flask import Flask, request, jsonify, send_from_directory
from pathlib import Path
import sqlite3
import re
from datetime import datetime, timezone

import os
from functools import wraps
from flask import session, redirect
from werkzeug.security import check_password_hash
from dotenv import load_dotenv

# --------------------------------------------------
# 1. CONFIGURATION
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
DATABASE_DIR = BASE_DIR / "instance"
DATABASE_PATH = DATABASE_DIR / "portfolio.db"

# Chargement du fichier .env
load_dotenv(BASE_DIR / ".env", override=True)

app = Flask(__name__)

app.secret_key = os.environ.get("PORTFOLIO_SECRET_KEY")

if not app.secret_key:
    raise RuntimeError("La variable PORTFOLIO_SECRET_KEY est absente.")

ADMIN_PASSWORD_HASH = os.environ.get("ADMIN_PASSWORD_HASH")

if not ADMIN_PASSWORD_HASH:
    raise RuntimeError("La variable ADMIN_PASSWORD_HASH est absente.")


# Pages autorisées
PAGES = {
    "apropos.html",
    "competences.html",
    "projets.html",
    "publications.html",
    "contact.html"
}


# --------------------------------------------------
# 2. GESTION DE LA BASE DE DONNÉES
# --------------------------------------------------

def get_db_connection():
    """Ouvre une connexion à la base SQLite."""
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_database():
    """Crée la base et met à niveau sa structure si nécessaire."""

    DATABASE_DIR.mkdir(parents=True, exist_ok=True)

    with get_db_connection() as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                category TEXT,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'Nouveau'
            )
        """)

        # Vérifier si la colonne status existe déjà
        columns = connection.execute(
            "PRAGMA table_info(messages)"
        ).fetchall()

        column_names = [column["name"] for column in columns]

        # Ajouter la colonne aux bases déjà créées
        if "status" not in column_names:
            connection.execute("""
                ALTER TABLE messages
                ADD COLUMN status TEXT NOT NULL DEFAULT 'Nouveau'
            """)

        connection.commit()

# --------------------------------------------------
# 3. ROUTES DES PAGES
# --------------------------------------------------

@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/pages/<page_name>")
def pages(page_name):
    if page_name not in PAGES:
            return "Page introuvable", 404



    return send_from_directory(BASE_DIR / "pages", page_name)


# --------------------------------------------------
# 4. ROUTE DES RESSOURCES STATIQUES
# --------------------------------------------------

@app.route("/assets/<path:filename>")
def assets(filename):
    return send_from_directory(BASE_DIR / "assets", filename)


# --------------------------------------------------
# 5. TRAITEMENT DU FORMULAIRE DE CONTACT
# --------------------------------------------------

@app.route("/api/contact", methods=["POST"])
def receive_contact():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Données du formulaire invalides."
        }), 400

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    category = str(data.get("category", "")).strip()
    message = str(data.get("message", "")).strip()
    consent = data.get("consent") is True

    # Vérification des champs obligatoires
    if not all([name, email, subject, message]):
        return jsonify({
            "success": False,
            "message": "Veuillez renseigner tous les champs obligatoires."
        }), 400

    # Limitation des longueurs
    if (
        len(name) > 120
        or len(email) > 254
        or len(subject) > 200
        or len(category) > 100
        or len(message) > 5000
    ):
        return jsonify({
            "success": False,
            "message": "Un ou plusieurs champs sont trop longs."
        }), 400

    # Vérification simple de l'adresse électronique
    email_pattern = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"

    if not re.match(email_pattern, email):
        return jsonify({
            "success": False,
            "message": "L'adresse électronique est invalide."
        }), 400

    if not consent:
        return jsonify({
            "success": False,
            "message": "Le consentement est nécessaire pour envoyer le message."
        }), 400

    # Enregistrement du message
    created_at = datetime.now(timezone.utc).isoformat()

    try:
        with get_db_connection() as connection:
            connection.execute("""
                INSERT INTO messages (
                    name, email, subject, category,
                    message, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                name,
                email,
                subject,
                category,
                message,
                created_at
            ))

            connection.commit()

        return jsonify({
            "success": True,
            "message": "Votre message a bien été enregistré."
        }), 201

    except sqlite3.Error:
        app.logger.exception("Erreur lors de l'enregistrement du message.")

        return jsonify({
            "success": False,
            "message": "Une erreur est survenue lors de l'enregistrement."
        }), 500



# --------------------------------------------------
# 6. AUTHENTIFICATION ADMINISTRATEUR
# --------------------------------------------------

def admin_required(function):
    """Protège une route en exigeant une session administrateur."""

    @wraps(function)
    def wrapper(*args, **kwargs):
        if not session.get("admin_logged_in"):
            return jsonify({
                "success": False,
                "message": "Authentification requise."
            }), 401

        return function(*args, **kwargs)

    return wrapper


@app.route("/admin")
def admin_page():
    """Affiche la page d'administration."""
    return send_from_directory(BASE_DIR, "admin.html")


@app.route("/api/admin/login", methods=["POST"])
def admin_login():

    data = request.get_json(silent=True) or {}
    password = str(data.get("password", ""))

    if not check_password_hash(ADMIN_PASSWORD_HASH, password):
        return jsonify({
            "success": False,
            "message": "Mot de passe incorrect."
        }), 401

    session.clear()
    session["admin_logged_in"] = True

    return jsonify({
        "success": True,
        "message": "Connexion réussie."
    })


@app.route("/api/admin/logout", methods=["POST"])
@admin_required
def admin_logout():

    session.clear()

    return jsonify({
        "success": True,
        "message": "Déconnexion réussie."
    })


# --------------------------------------------------
# 7. CONSULTATION DES MESSAGES
# --------------------------------------------------

@app.route("/api/admin/messages", methods=["GET"])
@admin_required
def admin_messages():

    try:
        with get_db_connection() as connection:
            rows = connection.execute("""
                SELECT
                    id,
                    name,
                    email,
                    subject,
                    category,
                    created_at,
                    status
                FROM messages
                ORDER BY id DESC
            """).fetchall()

        messages = [dict(row) for row in rows]

        return jsonify({
            "success": True,
            "messages": messages
        })

    except sqlite3.Error:
        app.logger.exception("Erreur de lecture des messages.")

        return jsonify({
            "success": False,
            "message": "Impossible de récupérer les messages."
        }), 500


# --------------------------------------------------
# 8. CONSULTATION D'UN MESSAGE
# --------------------------------------------------

@app.route("/api/admin/messages/<int:message_id>", methods=["GET"])
@admin_required
def admin_message_detail(message_id):

    try:
        with get_db_connection() as connection:
            row = connection.execute("""
                SELECT *
                FROM messages
                WHERE id = ?
            """, (message_id,)).fetchone()

        if row is None:
            return jsonify({
                "success": False,
                "message": "Message introuvable."
            }), 404

        return jsonify({
            "success": True,
            "message": dict(row)
        })

    except sqlite3.Error:
        app.logger.exception("Erreur de lecture du message.")

        return jsonify({
            "success": False,
            "message": "Impossible de consulter ce message."
        }), 500


# --------------------------------------------------
# MODIFICATION DU STATUT D'UN MESSAGE
# --------------------------------------------------

@app.route("/api/admin/messages/<int:message_id>/status", methods=["PATCH"])
@admin_required
def update_message_status(message_id):

    data = request.get_json(silent=True) or {}
    new_status = data.get("status")

    allowed_statuses = ["Nouveau", "Lu", "Traité"]

    if new_status not in allowed_statuses:
        return jsonify({
            "success": False,
            "message": "Statut non autorisé."
        }), 400

    try:
        with get_db_connection() as connection:

            cursor = connection.execute("""
                UPDATE messages
                SET status = ?
                WHERE id = ?
            """, (new_status, message_id))

            connection.commit()

        if cursor.rowcount == 0:
            return jsonify({
                "success": False,
                "message": "Message introuvable."
            }), 404

        return jsonify({
            "success": True,
            "message": "Statut modifié avec succès.",
            "status": new_status
        })

    except sqlite3.Error:
        app.logger.exception("Erreur de modification du statut.")

        return jsonify({
            "success": False,
            "message": "Impossible de modifier le statut."
        }), 500

# --------------------------------------------------
# 9. SUPPRESSION D'UN MESSAGE
# --------------------------------------------------

@app.route("/api/admin/messages/<int:message_id>", methods=["DELETE"])
@admin_required
def admin_delete_message(message_id):

    try:
        with get_db_connection() as connection:
            cursor = connection.execute("""
                DELETE FROM messages
                WHERE id = ?
            """, (message_id,))

            connection.commit()

        if cursor.rowcount == 0:
            return jsonify({
                "success": False,
                "message": "Message introuvable."
            }), 404

        return jsonify({
            "success": True,
            "message": "Message supprimé."
        })

    except sqlite3.Error:
        app.logger.exception("Erreur de suppression.")

        return jsonify({
            "success": False,
            "message": "La suppression a échoué."
        }), 500


# Initialiser la base de données au chargement de l'application
init_database()



# --------------------------------------------------
# 10. LANCEMENT DU SERVEUR
# --------------------------------------------------

if __name__ == "__main__":
    # init_database()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
