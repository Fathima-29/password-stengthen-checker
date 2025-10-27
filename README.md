# Password Strength Checker

A comprehensive Flask-based web application that analyzes password strength and provides detailed security feedback with real-time strength assessment.

## 🌐 Live Demo
**Live Application:** [https://password-stengthen-checker.onrender.com](https://password-stengthen-checker.onrender.com)

## 🚀 Features

- **Real-time Strength Analysis** - Instant password evaluation as you type
- **Entropy Calculation** - Mathematical measurement of password randomness
- **Crack Time Estimation** - Predicts how long it would take to brute-force your password
- **Pattern Detection** - Identifies common vulnerable patterns (sequential, repeated, keyboard patterns)
- **Password Generator** - Secure random password generator with customizable options
- **Comprehensive Feedback** - Detailed suggestions for improving password security
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## 🛠️ Technologies Used

- **Backend:** Python, Flask
- **Frontend:** JavaScript, HTML, CSS
- **Security:** Advanced entropy calculation, pattern recognition
- **Deployment:** Render
- **Dependencies:** Flask, Werkzeug, Gunicorn

## 📊 Password Analysis Criteria

- **Length Check** (Minimum 8 characters)
- **Character Variety** (Uppercase, lowercase, numbers, special characters)
- **Common Password Detection** (1000+ most common passwords)
- **Pattern Analysis** (Sequential, repeated, keyboard patterns)
- **Entropy Scoring** (Bits of entropy calculation)

## 🚀 Quick Start (Local Development)

### 1. Create a virtual environment and install dependencies
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1  # Windows
pip install -r requirements.txt
```

### 2. Run the application
```bash
python app.py
```
Open http://127.0.0.1:5000 in your browser.

## 📁 Project Structure
```
password-stengthen-checker/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── static/               # Frontend assets (CSS, JS)
├── templates/            # HTML templates
└── .gitignore           # Git exclusion rules
```

## 🔒 Security Features

- **No Password Storage** - Passwords are analyzed in memory only, never stored
- **Input Validation** - Comprehensive input sanitization and validation
- **Rate Limiting Ready** - Structure supports easy rate limiting implementation
- **Secure Headers** - Production-ready security configurations

## 🎯 Usage

1. **Visit the live demo** or run locally
2. **Type a password** in the input field for instant analysis
3. **Review the strength assessment** with detailed feedback
4. **Use the password generator** to create secure passwords
5. **Follow the suggestions** to improve your password security

## 📈 Strength Levels

- **Very Weak** 🚨 - Easily crackable (instant to minutes)
- **Weak** ⚠️ - Basic protection (hours to days)
- **Medium** ✅ - Moderate security (weeks to months)
- **Strong** 🛡️ - Good security (years)
- **Very Strong** 💪 - Excellent security (centuries)

## 🌟 API Endpoints

- `POST /api/check-password` - Analyze password strength
- `POST /api/generate-password` - Generate secure passwords

## 🔧 Deployment

This application is deployed on **Render** with:
- Automatic deployments from GitHub
- Production WSGI server (Gunicorn)
- Secure environment configuration
- Free tier hosting with auto-spin down

## 📝 Notes

- The application uses **client-side processing** for immediate feedback
- **No data is stored** - all analysis happens in real-time
- **Free Render tier** may take 30-50 seconds to wake up after inactivity
- Perfect for **security education** and **password policy enforcement**

## 👨‍💻 Development

To contribute or modify:
1. Fork the repository
2. Create a virtual environment
3. Install dependencies from `requirements.txt`
4. Make your changes and test locally
5. Submit a pull request

---

**Live Demo:** [https://password-stengthen-checker.onrender.com](https://password-stengthen-checker.onrender.com)

*Note: The free Render instance may take 30-50 seconds to wake up after periods of inactivity.*
