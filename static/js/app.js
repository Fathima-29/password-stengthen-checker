class PasswordStrengthChecker {
    constructor() {
        this.passwordInput = document.getElementById('passwordInput');
        this.toggleBtn = document.getElementById('toggleVisibility');
        this.clearBtn = document.getElementById('clearBtn');
        this.generateBtn = document.getElementById('generateBtn');
        this.strengthBar = document.getElementById('strengthBar');
        this.strengthLabel = document.getElementById('strengthLabel');
        this.entropyValue = document.getElementById('entropyValue');
        this.crackTimeValue = document.getElementById('crackTimeValue');
        this.criteriaList = document.getElementById('criteriaList');
        this.feedbackSection = document.getElementById('feedbackSection');
        this.feedbackList = document.getElementById('feedbackList');
        this.patternsSection = document.getElementById('patternsSection');
        this.patternsGrid = document.getElementById('patternsGrid');
        
        // Generator modal elements
        this.generatorModal = document.getElementById('generatorModal');
        this.closeGenerator = document.getElementById('closeGenerator');
        this.passwordLength = document.getElementById('passwordLength');
        this.lengthValue = document.getElementById('lengthValue');
        this.includeSymbols = document.getElementById('includeSymbols');
        this.generatePasswordBtn = document.getElementById('generatePasswordBtn');
        this.generatedPassword = document.getElementById('generatedPassword');
        this.generatedPasswordInput = document.getElementById('generatedPasswordInput');
        this.copyPassword = document.getElementById('copyPassword');
        this.generatedAnalysis = document.getElementById('generatedAnalysis');
        
        this.debounceTimer = null;
        this.isAnalyzing = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateLengthDisplay();
    }
    
    setupEventListeners() {
        // Password input events
        this.passwordInput.addEventListener('input', (e) => {
            this.debounceAnalyze(e.target.value);
        });
        
        this.passwordInput.addEventListener('paste', (e) => {
            setTimeout(() => {
                this.debounceAnalyze(e.target.value);
            }, 100);
        });
        
        // Toggle visibility
        this.toggleBtn.addEventListener('click', () => {
            this.togglePasswordVisibility();
        });
        
        // Clear button
        this.clearBtn.addEventListener('click', () => {
            this.clearPassword();
        });
        
        // Generate button
        this.generateBtn.addEventListener('click', () => {
            this.openGenerator();
        });
        
        // Generator modal events
        this.closeGenerator.addEventListener('click', () => {
            this.closeGeneratorModal();
        });
        
        this.passwordLength.addEventListener('input', () => {
            this.updateLengthDisplay();
        });
        
        this.generatePasswordBtn.addEventListener('click', () => {
            this.generatePassword();
        });
        
        this.copyPassword.addEventListener('click', () => {
            this.copyGeneratedPassword();
        });
        
        // Close modal when clicking outside
        this.generatorModal.addEventListener('click', (e) => {
            if (e.target === this.generatorModal) {
                this.closeGeneratorModal();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeGeneratorModal();
            }
        });
    }
    
    debounceAnalyze(password) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.analyzePassword(password);
        }, 300);
    }
    
    async analyzePassword(password) {
        if (this.isAnalyzing) return;
        
        this.isAnalyzing = true;
        this.showLoadingState();
        
        try {
            const response = await fetch('/api/check-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ password: password })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            this.updateUI(data);
            
        } catch (error) {
            console.error('Error analyzing password:', error);
            this.showError('Failed to analyze password. Please try again.');
        } finally {
            this.isAnalyzing = false;
            this.hideLoadingState();
        }
    }
    
    updateUI(data) {
        this.updateStrengthMeter(data);
        this.updateCriteria(data.criteria);
        this.updateFeedback(data.feedback);
        this.updatePatterns(data.patterns);
        this.updateDetails(data);
    }
    
    updateStrengthMeter(data) {
        const { strength, score } = data;
        
        // Update strength bar
        this.strengthBar.className = `strength-bar ${strength}`;
        
        // Update strength label
        this.strengthLabel.className = `strength-label ${strength}`;
        this.strengthLabel.textContent = this.getStrengthText(strength, score);
    }
    
    getStrengthText(strength, score) {
        const strengthTexts = {
            'empty': 'Enter a password',
            'very_weak': 'Very Weak',
            'weak': 'Weak',
            'medium': 'Medium',
            'strong': 'Strong',
            'very_strong': 'Very Strong'
        };
        
        return strengthTexts[strength] || 'Unknown';
    }
    
    updateCriteria(criteria) {
        const criterionElements = this.criteriaList.querySelectorAll('.criterion');
        
        criterionElements.forEach(element => {
            const criterion = element.dataset.criterion;
            const isValid = criteria[criterion];
            const icon = element.querySelector('i');
            
            element.className = `criterion ${isValid ? 'valid' : 'invalid'}`;
            icon.className = `fas ${isValid ? 'fa-check' : 'fa-times'}`;
        });
    }
    
    updateFeedback(feedback) {
        if (feedback && feedback.length > 0) {
            this.feedbackList.innerHTML = '';
            feedback.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                this.feedbackList.appendChild(li);
            });
            this.feedbackSection.style.display = 'block';
        } else {
            this.feedbackSection.style.display = 'none';
        }
    }
    
    updatePatterns(patterns) {
        if (!patterns) {
            this.patternsSection.style.display = 'none';
            return;
        }
        
        this.patternsGrid.innerHTML = '';
        
        const patternItems = [
            { key: 'sequential', label: 'Sequential Characters', icon: 'fa-sort' },
            { key: 'repeated', label: 'Repeated Characters', icon: 'fa-repeat' },
            { key: 'keyboard_pattern', label: 'Keyboard Pattern', icon: 'fa-keyboard' },
            { key: 'common_words', label: 'Common Words', icon: 'fa-book' }
        ];
        
        patternItems.forEach(item => {
            const detected = patterns[item.key];
            const div = document.createElement('div');
            div.className = `pattern-item ${detected ? 'detected' : 'safe'}`;
            div.innerHTML = `
                <i class="fas ${item.icon}"></i>
                <div>${item.label}</div>
                <div class="pattern-status">${detected ? 'Detected' : 'Safe'}</div>
            `;
            this.patternsGrid.appendChild(div);
        });
        
        this.patternsSection.style.display = 'block';
    }
    
    updateDetails(data) {
        this.entropyValue.textContent = data.entropy || 0;
        this.crackTimeValue.textContent = data.crack_time || 'Instantly';
    }
    
    togglePasswordVisibility() {
        const isPassword = this.passwordInput.type === 'password';
        this.passwordInput.type = isPassword ? 'text' : 'password';
        
        const icon = this.toggleBtn.querySelector('i');
        icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
    }
    
    clearPassword() {
        this.passwordInput.value = '';
        this.passwordInput.type = 'password';
        this.passwordInput.focus();
        
        // Reset UI
        this.strengthBar.className = 'strength-bar';
        this.strengthLabel.className = 'strength-label';
        this.strengthLabel.textContent = 'Enter a password';
        this.entropyValue.textContent = '0';
        this.crackTimeValue.textContent = 'Instantly';
        
        // Reset criteria
        const criterionElements = this.criteriaList.querySelectorAll('.criterion');
        criterionElements.forEach(element => {
            element.className = 'criterion';
            const icon = element.querySelector('i');
            icon.className = 'fas fa-times';
        });
        
        // Hide sections
        this.feedbackSection.style.display = 'none';
        this.patternsSection.style.display = 'none';
        
        // Reset toggle button
        const icon = this.toggleBtn.querySelector('i');
        icon.className = 'fas fa-eye';
    }
    
    openGenerator() {
        this.generatorModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    closeGeneratorModal() {
        this.generatorModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    updateLengthDisplay() {
        this.lengthValue.textContent = this.passwordLength.value;
    }
    
    async generatePassword() {
        const length = parseInt(this.passwordLength.value);
        const includeSymbols = this.includeSymbols.checked;
        
        try {
            const response = await fetch('/api/generate-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    length: length,
                    symbols: includeSymbols
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            this.displayGeneratedPassword(data);
            
        } catch (error) {
            console.error('Error generating password:', error);
            this.showError('Failed to generate password. Please try again.');
        }
    }
    
    displayGeneratedPassword(data) {
        this.generatedPasswordInput.value = data.password;
        this.generatedPassword.style.display = 'block';
        
        // Display analysis
        const analysis = data.analysis;
        this.generatedAnalysis.innerHTML = `
            <div class="analysis-summary">
                <strong>Strength:</strong> ${this.getStrengthText(analysis.strength, analysis.score)}<br>
                <strong>Entropy:</strong> ${analysis.entropy} bits<br>
                <strong>Time to crack:</strong> ${analysis.crack_time}
            </div>
        `;
    }
    
    async copyGeneratedPassword() {
        try {
            await navigator.clipboard.writeText(this.generatedPasswordInput.value);
            
            // Visual feedback
            const originalText = this.copyPassword.innerHTML;
            this.copyPassword.innerHTML = '<i class="fas fa-check"></i>';
            this.copyPassword.style.background = '#28a745';
            
            setTimeout(() => {
                this.copyPassword.innerHTML = originalText;
                this.copyPassword.style.background = '#667eea';
            }, 2000);
            
        } catch (error) {
            console.error('Failed to copy password:', error);
            this.showError('Failed to copy password to clipboard.');
        }
    }
    
    showLoadingState() {
        this.passwordInput.classList.add('loading');
        this.passwordInput.disabled = true;
    }
    
    hideLoadingState() {
        this.passwordInput.classList.remove('loading');
        this.passwordInput.disabled = false;
    }
    
    showError(message) {
        // Create a temporary error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideInRight 0.3s ease;
        `;
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(errorDiv);
            }, 300);
        }, 3000);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PasswordStrengthChecker();
});

// Service Worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
