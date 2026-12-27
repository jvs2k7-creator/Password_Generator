
from flask import Flask, render_template, request, jsonify
import secrets

app = Flask(__name__)

# Character groups
UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
LOWERCASE = "abcdefghijklmnopqrstuvwxyz"
NUMBERS = "0123456789"
SYMBOLS = "!@#$%^&*()-_=+[]{}?"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/generate", methods=["POST"])
def generate_password():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data."}), 400

    length = data.get("length")
    include_uppercase = data.get("uppercase")
    include_lowercase = data.get("lowercase")
    include_numbers = data.get("numbers")
    include_symbols = data.get("symbols")

    # Validate password length
    if type(length) is not int or length < 1 or length > 128:
        return jsonify({
            "error": "Password length must be between 1 and 128."
        }), 400

    # Validate checkbox values
    options = [
        include_uppercase,
        include_lowercase,
        include_numbers,
        include_symbols
    ]

    if any(type(option) is not bool for option in options):
        return jsonify({"error": "Invalid character options."}), 400

    # Build selected character groups
    selected_groups = []

    if include_uppercase:
        selected_groups.append(UPPERCASE)

    if include_lowercase:
        selected_groups.append(LOWERCASE)

    if include_numbers:
        selected_groups.append(NUMBERS)

    if include_symbols:
        selected_groups.append(SYMBOLS)

    if not selected_groups:
        return jsonify({
            "error": "Select at least one character type."
        }), 400

    if length < len(selected_groups):
        return jsonify({
            "error": "Password length must be at least the number of selected character types."
        }), 400

    # Combine selected character groups
    all_characters = "".join(selected_groups)

    # Guarantee at least one character from every selected group
    password_characters = [
        secrets.choice(group) for group in selected_groups
    ]

    # Fill the remaining password length
    while len(password_characters) < length:
        password_characters.append(
            secrets.choice(all_characters)
        )

    # Securely shuffle the characters
    secrets.SystemRandom().shuffle(password_characters)

    password = "".join(password_characters)

    return jsonify({"password": password})


if __name__ == "__main__":
    app.run(debug=True)
