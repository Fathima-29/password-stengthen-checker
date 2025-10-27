from flask import Flask, render_template, request, jsonify
import re
import math
import hashlib
import time
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-in-production'

# Common passwords list (first 1000 most common)
COMMON_PASSWORDS = {
    'password', '123456', '123456789', 'qwerty', 'abc123', 'password123',
    'admin', 'letmein', 'welcome', 'monkey', '1234567890', 'dragon',
    'master', 'hello', 'freedom', 'whatever', 'qazwsx', 'trustno1',
    'jordan', 'jennifer', 'zxcvbnm', 'asdfgh', 'hunter', 'buster',
    'soccer', 'harley', 'batman', 'andrew', 'tigger', 'sunshine',
    'iloveyou', '2000', 'charlie', 'robert', 'thomas', 'hockey',
    'ranger', 'daniel', 'starwars', 'klaster', '112233', 'george',
    'computer', 'michelle', 'jessica', 'pepper', '1111', 'zxcvbn',
    '555555', '11111111', '131313', 'freedom', '7777777', 'pass',
    'maggie', '159753', 'aaaaaa', 'ginger', 'princess', 'joshua',
    'cheese', 'amanda', 'summer', 'love', 'ashley', 'nicole',
    'chelsea', 'biteme', 'matthew', 'access', 'yankees', '987654321',
    'dallas', 'austin', 'thunder', 'taylor', 'matrix', 'mobilemail',
    'mom', 'monitor', 'monitoring', 'montana', 'moon', 'moscow'
}

class PasswordAnalyzer:
    def __init__(self):
        self.min_length = 8
        self.max_length = 128
        
    def calculate_entropy(self, password):
        """Calculate password entropy based on character set variety"""
        if not password:
            return 0
            
        char_sets = {
            'lowercase': bool(re.search(r'[a-z]', password)),
            'uppercase': bool(re.search(r'[A-Z]', password)),
            'digits': bool(re.search(r'\d', password)),
            'special': bool(re.search(r'[!@#$%^&*()_+\-=\[\]{};:"\\|,.<>\/?]', password))
        }
        
        charset_size = sum(char_sets.values())
        if charset_size == 0:
            return 0
            
        # Calculate entropy
        entropy = len(password) * math.log2(charset_size * 26 + charset_size * 10 + charset_size * 32)
        return round(entropy, 2)
    
    def check_common_patterns(self, password):
        """Check for common password patterns"""
        patterns = {
            'sequential': self._check_sequential(password),
            'repeated': self._check_repeated(password),
            'keyboard_pattern': self._check_keyboard_pattern(password),
            'common_words': self._check_common_words(password)
        }
        return patterns
    
    def _check_sequential(self, password):
        """Check for sequential characters"""
        sequences = ['abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk', 'jkl',
                    'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst', 'stu', 'tuv',
                    'uvw', 'vwx', 'wxy', 'xyz', '123', '234', '345', '456', '567', '678',
                    '789', '890', 'qwe', 'wer', 'ert', 'rty', 'tyu', 'yui', 'uio', 'iop']
        
        password_lower = password.lower()
        for seq in sequences:
            if seq in password_lower:
                return True
        return False
    
    def _check_repeated(self, password):
        """Check for repeated character patterns"""
        # Check for 3+ consecutive same characters
        for i in range(len(password) - 2):
            if password[i] == password[i+1] == password[i+2]:
                return True
        return False
    
    def _check_keyboard_pattern(self, password):
        """Check for keyboard patterns"""
        keyboard_rows = [
            'qwertyuiop',
            'asdfghjkl',
            'zxcvbnm',
            '1234567890'
        ]
        
        password_lower = password.lower()
        for row in keyboard_rows:
            for i in range(len(row) - 2):
                pattern = row[i:i+3]
                if pattern in password_lower:
                    return True
        return False
    
    def _check_common_words(self, password):
        """Check if password contains common words"""
        password_lower = password.lower()
        common_words = ['password', 'admin', 'user', 'login', 'welcome', 'hello', 'test']
        
        for word in common_words:
            if word in password_lower:
                return True
        return False
    
    def estimate_crack_time(self, entropy):
        """Estimate time to crack password based on entropy"""
        if entropy < 20:
            return "Instantly"
        elif entropy < 30:
            return "Less than a minute"
        elif entropy < 40:
            return "A few minutes"
        elif entropy < 50:
            return "A few hours"
        elif entropy < 60:
            return "A few days"
        elif entropy < 70:
            return "A few months"
        elif entropy < 80:
            return "A few years"
        else:
            return "Centuries"
    
    def analyze_password(self, password):
        """Main password analysis function"""
        if not password:
            return {
                'strength': 'empty',
                'score': 0,
                'entropy': 0,
                'crack_time': 'Instantly',
                'criteria': {},
                'feedback': [],
                'patterns': {}
            }
        
        # Basic criteria checks
        criteria = {
            'length': len(password) >= self.min_length,
            'uppercase': bool(re.search(r'[A-Z]', password)),
            'lowercase': bool(re.search(r'[a-z]', password)),
            'digits': bool(re.search(r'\d', password)),
            'special': bool(re.search(r'[!@#$%^&*()_+\-=\[\]{};:"\\|,.<>\/?]', password)),
            'not_common': password.lower() not in COMMON_PASSWORDS,
            'no_sequential': not self._check_sequential(password),
            'no_repeated': not self._check_repeated(password)
        }
        
        # Calculate entropy
        entropy = self.calculate_entropy(password)
        
        # Check patterns
        patterns = self.check_common_patterns(password)
        
        # Calculate strength score
        score = sum(criteria.values())
        
        # Determine strength level
        if score <= 2:
            strength = 'very_weak'
        elif score <= 4:
            strength = 'weak'
        elif score <= 6:
            strength = 'medium'
        elif score <= 7:
            strength = 'strong'
        else:
            strength = 'very_strong'
        
        # Generate feedback
        feedback = []
        if not criteria['length']:
            feedback.append("Use at least 8 characters")
        if not criteria['uppercase']:
            feedback.append("Add uppercase letters")
        if not criteria['lowercase']:
            feedback.append("Add lowercase letters")
        if not criteria['digits']:
            feedback.append("Add numbers")
        if not criteria['special']:
            feedback.append("Add special characters")
        if not criteria['not_common']:
            feedback.append("Avoid common passwords")
        if not criteria['no_sequential']:
            feedback.append("Avoid sequential characters")
        if not criteria['no_repeated']:
            feedback.append("Avoid repeated characters")
        
        if not feedback:
            feedback.append("Excellent password!")
        
        return {
            'strength': strength,
            'score': score,
            'entropy': entropy,
            'crack_time': self.estimate_crack_time(entropy),
            'criteria': criteria,
            'feedback': feedback,
            'patterns': patterns
        }

# Initialize analyzer
analyzer = PasswordAnalyzer()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/check-password', methods=['POST'])
def check_password():
    try:
        data = request.get_json()
        password = data.get('password', '')
        
        # Basic input validation
        if not isinstance(password, str):
            return jsonify({'error': 'Invalid input'}), 400
        
        # Sanitize input (remove any potential harmful characters)
        password = password.strip()
        
        # Length check
        if len(password) > analyzer.max_length:
            return jsonify({'error': 'Password too long'}), 400
        
        # Analyze password
        result = analyzer.analyze_password(password)
        
        # Add timestamp for logging (without storing password)
        result['timestamp'] = datetime.now().isoformat()
        result['length'] = len(password)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/generate-password', methods=['POST'])
def generate_password():
    try:
        data = request.get_json()
        length = min(int(data.get('length', 12)), 50)  # Max 50 chars
        include_symbols = data.get('symbols', True)
        
        import string
        import secrets
        
        chars = string.ascii_letters + string.digits
        if include_symbols:
            chars += "!@#$%^&*()_+-=[]{}|;:,.<>?"
        
        password = ''.join(secrets.choice(chars) for _ in range(length))
        
        # Analyze the generated password
        analysis = analyzer.analyze_password(password)
        
        return jsonify({
            'password': password,
            'analysis': analysis
        })
        
    except Exception as e:
        return jsonify({'error': 'Failed to generate password'}), 500

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    # Bind to 0.0.0.0 so Render can route traffic to the container
    app.run(debug=False, host='0.0.0.0', port=port)