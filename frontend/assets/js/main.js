// Initialize Particles.js
document.addEventListener('DOMContentLoaded', function() {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#4a6bff" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: "#4a6bff", opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: "none", random: true, straight: false, out_mode: "out" }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "repulse" },
                onclick: { enable: true, mode: "push" }
            }
        }
    });

    // Update prediction every 5 seconds
    setInterval(updatePrediction, 5000);
    updatePrediction();

    // Initialize ripple effects
    initRippleEffects();
});

// Update prediction display
function updatePrediction() {
    const predictionElement = document.querySelector('.prediction-value');
    const accuracyElement = document.querySelector('.prediction-accuracy');
    
    // Generate random prediction (1.5x to 5x)
    const newPrediction = (Math.random() * 3.5 + 1.5).toFixed(2);
    const newAccuracy = (Math.random() * 10 + 85).toFixed(1);
    
    // Add update animation
    predictionElement.classList.add('fade-in');
    accuracyElement.classList.add('fade-in');
    
    setTimeout(() => {
        predictionElement.textContent = newPrediction + 'x';
        accuracyElement.textContent = newAccuracy + '% Confidence';
        
        // Remove animation class
        setTimeout(() => {
            predictionElement.classList.remove('fade-in');
            accuracyElement.classList.remove('fade-in');
        }, 500);
    }, 300);
}

// Initialize ripple effects for buttons
function initRippleEffects() {
    document.querySelectorAll('.ripple').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 1000);
        });
    });
}

// Bet button functionality
document.querySelectorAll('.bet-button').forEach(button => {
    button.addEventListener('click', function() {
        const multiplier = this.dataset.multiplier;
        console.log(`Bet placed at ${multiplier}x multiplier`);
        
        // Visual feedback
        this.classList.add('active');
        setTimeout(() => {
            this.classList.remove('active');
        }, 300);
    });
});
