// Authentication Functions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles
    particlesJS('particles-js', {
        particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: "#4a6bff" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: "#4a6bff", opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2 }
        }
    });

    // Login Form Submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.email.value;
            const password = this.password.value;
            
            // Simulate login
            console.log('Login attempt with:', email, password);
            showToast('Login successful! Redirecting...');
            
            // Redirect to dashboard after delay
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    // Signup Form Submission
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate passwords match
            if (this.password.value !== this['confirm-password'].value) {
                showToast('Passwords do not match!', 'error');
                return;
            }
            
            // Simulate signup
            console.log('Signup attempt with:', {
                name: this.name.value,
                email: this.email.value,
                password: this.password.value
            });
            
            showToast('Account created! Starting your free trial...');
            
            // Redirect to dashboard after delay
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    // Show toast notification
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
});