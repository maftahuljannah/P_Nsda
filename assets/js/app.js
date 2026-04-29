// Live Date & Time in Footer (English)
// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Live Date & Time in Footer

function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    
    const datetimeElement = document.getElementById('datetime');
    if (datetimeElement) {
        datetimeElement.innerHTML = now.toLocaleDateString('en-US', options);
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Simple Form Validation for Contact Page
function validateContactForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    if (name === '' || email === '' || phone === '') {
        alert('fill up important information');
        return false;
    }
    alert('Thank you, send your message');
    return true;
}