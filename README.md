# 🔐 Secure Password Generator

A secure and user-friendly password generator built using **Python and Flask**, with a responsive web interface.

## 🚀 Features

- Generate passwords from 1 to 128 characters.
- Choose uppercase letters, lowercase letters, numbers, and symbols.
- Uses Python's `secrets` module for secure random generation.
- Ensures at least one character from every selected character group.
- Password strength indicator.
- Copy generated passwords to the clipboard.
- Input validation and error handling.
- Responsive user interface.

## 🛠️ Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript
- Git and GitHub

## 📁 Project Structure

```text
Password_Generator/
│
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jvs2k7-creator/Password_Generator.git
```

### 2. Open the project folder

```bash
cd Password_Generator
```

### 3. Create a virtual environment

```bash
py -m venv .venv
```

### 4. Activate the virtual environment (Windows PowerShell)

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
py -m pip install -r requirements.txt
```

### 6. Run the application

```bash
py app.py
```

Open your browser and visit:

http://127.0.0.1:5000/

## 🔒 Security

This project uses Python's `secrets` module instead of the standard `random` module for password generation. Generated passwords are not saved to a database by this application.

## 👩‍💻 Author

**GitHub:** [jvs2k7-creator](https://github.com/jvs2k7-creator)

## 📌 Project Status

Completed – Basic working version (MVP).