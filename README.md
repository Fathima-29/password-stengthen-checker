# Password Strength Checker

A comprehensive full-stack web application that analyzes password strength in real-time using Python Flask backend and modern HTML/CSS/JavaScript frontend.

## 🚀 Features

### Core Functionality
- **Real-time Password Analysis**: Instant strength evaluation as you type
- **Comprehensive Strength Metrics**: Entropy calculation, crack time estimation
- **Visual Strength Indicators**: Color-coded strength meter and progress bars
- **Detailed Criteria Checklist**: 8-point password validation system
- **Security Pattern Detection**: Identifies common vulnerabilities
- **Password Generator**: Built-in secure password generator with customizable options

### Security Features
- **No Password Storage**: Passwords are never stored or logged
- **Rate Limiting**: API endpoints protected against abuse
- **Input Sanitization**: Comprehensive input validation and sanitization
- **HTTPS Ready**: Production-ready security configurations

### User Experience
- **Modern UI**: Clean, responsive design with smooth animations
- **Password Visibility Toggle**: Show/hide password functionality
- **Real-time Feedback**: Instant recommendations and improvements
- **Mobile Responsive**: Optimized for all device sizes
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠️ Technical Stack

- **Backend**: Python 3.8+ with Flask
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Security**: Flask-Limiter for rate limiting
- **Styling**: Modern CSS with Flexbox/Grid
- **Icons**: Font Awesome 6.0

## 📋 Password Strength Criteria

The application evaluates passwords based on 8 key criteria:

1. **Length**: Minimum 8 characters
2. **Uppercase Letters**: Contains A-Z
3. **Lowercase Letters**: Contains a-z
4. **Numbers**: Contains 0-9
5. **Special Characters**: Contains !@#$%^&*()_+-=[]{}|;:,.<>?
6. **Not Common**: Avoids top 1000 common passwords
7. **No Sequential**: No sequential characters (abc, 123, etc.)
8. **No Repeated**: No repeated character patterns

## 🔧 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip (Python package installer)

### Installation Steps

1. **Clone or Download** the project files to your local machine

2. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Application**:
   ```bash
   python app.py
   ```

4. **Access the Application**:
   Open your web browser and navigate to `http://localhost:5000`

### Development Setup

For development with auto-reload:
```bash
export FLASK_ENV=development
python app.py
```

## 📁 Project Structure

```
password-strength-checker/
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── README.md             # Project documentation
├── static/               # Static assets
│   ├── css/
│   │   └── style.css     # Main stylesheet
│   ├── js/
│   │   └── app.js        # Frontend JavaScript
│   └── images/           # Image assets
└── templates/            # HTML templates
    └── index.html        # Main application template
```

## 🔌 API Endpoints

### POST /api/check-password
Analyzes password strength and returns detailed metrics.

**Request Body**:
```json
{
    "password": "your_password_here"
}
```

**Response**:
```json
{
    "strength": "strong",
    "score": 7,
    "entropy": 45.2,
    "crack_time": "A few hours",
    "criteria": {
        "length": true,
        "uppercase": true,
        "lowercase": true,
        "digits": true,
        "special": true,
        "not_common": true,
        "no_sequential": true,
        "no_repeated": false
    },
    "feedback": ["Avoid repeated characters"],
    "patterns": {
        "sequential": false,
        "repeated": true,
        "keyboard_pattern": false,
        "common_words": false
    },
    "timestamp": "2024-01-01T12:00:00",
    "length": 12
}
```

### POST /api/generate-password
Generates a secure password with customizable options.

**Request Body**:
```json
{
    "length": 12,
    "symbols": true
}
```

**Response**:
```json
{
    "password": "K9#mP2$vL8@n",
    "analysis": {
        "strength": "very_strong",
        "score": 8,
        "entropy": 52.1,
        "crack_time": "A few days",
        "criteria": { ... },
        "feedback": ["Excellent password!"],
        "patterns": { ... }
    }
}
```

## 🔒 Security Considerations

### Production Deployment
- Change the Flask secret key in `app.py`
- Use HTTPS in production
- Implement CSRF protection
- Set up proper logging and monitoring
- Configure firewall rules
- Use environment variables for sensitive data

### Rate Limiting
- Default: 200 requests per day, 50 per hour
- Password check endpoint: 10 requests per minute
- Password generation: 5 requests per minute

### Data Privacy
- Passwords are never stored in database
- No logging of password content
- Analysis performed in memory only
- No tracking or analytics on password data

## 🎨 Customization

### Styling
Modify `static/css/style.css` to customize:
- Color scheme
- Typography
- Layout spacing
- Animation effects
- Responsive breakpoints

### Strength Algorithm
Update the `PasswordAnalyzer` class in `app.py` to:
- Modify strength criteria
- Adjust entropy calculations
- Add custom pattern detection
- Change crack time estimates

### Frontend Features
Extend `static/js/app.js` to add:
- Additional validation rules
- Custom UI components
- Integration with external services
- Advanced password generation options

## 🚀 Deployment Options

### Local Development
```bash
python app.py
```

### Deploy to Render

Two options:

- Using render.yaml (Infrastructure as Code)
- Manual web service setup via Render dashboard

#### Option A) One‑click with render.yaml

This repo includes a `render.yaml` that defines the web service.

Steps:
1. Push this project to GitHub.
2. Go to `https://render.com` and create/log in to your account.
3. Click "New" → "Blueprint".
4. Paste your repository URL, then click "Connect".
5. Render will detect `render.yaml`. Click "Apply"/"Deploy".
6. Wait for the build to finish. Render will provide a live URL.

#### Option B) Manual service

1. Push this project to GitHub.
2. In Render, click "New" → "Web Service".
3. Select your GitHub repo.
4. Environment: `Python`
5. Build command: `pip install -r requirements.txt`
6. Start command: `gunicorn app:app --workers=2 --threads=4 --timeout=120`
7. Add Environment Variable `PYTHON_VERSION = 3.11.8` (or your preferred 3.11.x)
8. Click "Create Web Service".
9. After deploy, open the provided URL.

Notes:
- The app binds to `0.0.0.0` and uses the `PORT` env var automatically.
- Static files under `static/` are served by Flask.

### Docker Deployment
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

### Cloud Platforms
- **Heroku**: Add Procfile and deploy
- **AWS**: Use Elastic Beanstalk or EC2
- **Google Cloud**: Deploy to App Engine
- **Azure**: Use App Service

## 🧪 Testing

### Manual Testing
1. Test various password strengths
2. Verify rate limiting works
3. Check mobile responsiveness
4. Test password generator
5. Validate security measures

### Automated Testing
Add test files to verify:
- API endpoint functionality
- Password analysis accuracy
- Security measures effectiveness
- Frontend interactions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues, questions, or contributions:
- Create an issue in the repository
- Check the documentation
- Review the code comments
- Test with different password examples

## 🔮 Future Enhancements

- **Multi-language Support**: Internationalization
- **Password History**: Track strength trends (without storing passwords)
- **Export Features**: Download analysis reports
- **Advanced Patterns**: More sophisticated pattern detection
- **Integration APIs**: Connect with password managers
- **Offline Mode**: Service worker for offline functionality
- **Dark Mode**: Theme switching capability

---

**Security Note**: This application is designed for educational and personal use. For production environments handling sensitive data, consider additional security measures and professional security audits.
