// Handle appointment form submission
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const message = document.getElementById('message').value;

    // Confirmation popup
    alert(`Thank you, ${name}! Your appointment for ${service} on ${date} at ${time} has been booked. We'll contact you shortly to confirm.`);

    // Reset form
    this.reset();
});

// Initialize Vanta.js waves effect
VANTA.WAVES({
    el: "#hero",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    scaleMobile: 1.00,
    color: 0x16a085,
    shininess: 35.00,
    waveHeight: 15.00,
    waveSpeed: 0.85,
    zoom: 0.85
});