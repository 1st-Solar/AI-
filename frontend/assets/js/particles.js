<!-- 1. Load particles.js SAFELY from CDN -->
<script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>

<!-- 2. Initialize with ERROR PROTECTION -->
<script>
  document.addEventListener('DOMContentLoaded', function() {
    if (window.particlesJS) {  // More reliable check
      particlesJS('particles-js', {
        // Your EXACT config from particles.js file:
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: "#4a6bff" },
          shape: { type: "circle" },
          /* PASTE YOUR ENTIRE CONFIG HERE */
        },
        interactivity: {
          /* YOUR INTERACTIVITY SETTINGS */
        }
      });
    } else {
      console.warn("Particles.js failed to load");
    }
  });
</script>
