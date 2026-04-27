// ============================================
// CONTADOR REGRESIVO
// ============================================
function updateCountdown() {
    // Fecha objetivo: 29 de septiembre de 2026, 19:30 hs
    const targetDate = new Date('2026-09-29T19:30:00').getTime();
    
    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(3, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// Inicia el contador
updateCountdown();

// ============================================
// ANIMACIONES CON INTERSECTION OBSERVER
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.detail-card, .story-chapter, .timeline-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    observer.observe(el);
});

// ============================================
// SCROLL A SECCIÓN
// ============================================
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// FORMULARIO DE CONFIRMACIÓN
// ============================================
const form = document.getElementById('confirmationForm');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Recopilar datos del formulario
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        guests: document.getElementById('guests').value,
        dietary: document.getElementById('dietary').value,
        message: document.getElementById('message').value,
        date: new Date().toLocaleString('es-AR')
    };
    
    // Crear objeto FormData para envío
    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('guests', formData.guests);
    formDataToSend.append('dietary', formData.dietary);
    formDataToSend.append('message', formData.message);
    formDataToSend.append('_captcha', 'false');
    formDataToSend.append('_template', 'table');
    
    try {
        // Enviar a FormSubmit.co
        const response = await fetch('https://formsubmit.co/ajax/matiaswmedina.dev@gmail.com', {
            method: 'POST',
            body: formDataToSend
        });
        
        if (response.ok) {
            // Mostrar mensaje de éxito
            showSuccessMessage();
            form.reset();
        } else {
            showErrorMessage();
        }
    } catch (error) {
        console.error('Error:', error);
        showErrorMessage();
    }
});

function showSuccessMessage() {
    const btn = document.querySelector('.btn-submit');
    const originalText = btn.textContent;
    btn.textContent = '✓ ¡Confirmación Enviada!';
    btn.style.background = 'linear-gradient(135deg, #5a7a6b 0%, #7a9a8b 100%)';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = 'linear-gradient(135deg, var(--warm-gold) 0%, var(--light-gold) 100%)';
    }, 3000);
}

function showErrorMessage() {
    const btn = document.querySelector('.btn-submit');
    const originalText = btn.textContent;
    btn.textContent = '✗ Error. Intenta de nuevo';
    btn.style.background = '#c0392b';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = 'linear-gradient(135deg, var(--warm-gold) 0%, var(--light-gold) 100%)';
    }, 3000);
}

// ============================================
// PARALLAX EFFECT
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero, .closing');
    
    parallaxElements.forEach(el => {
        el.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    });
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// LOADER / FADE IN EN LOAD
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============================================
// EFECTOS ADICIONALES
// ============================================

// Efecto de click en galería (opcional - abre galería)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const src = img.src;
        // Aquí podrías abrir una galería modal si lo deseas
        console.log('Imagen clickeada:', src);
    });
});

// ============================================
// VALIDACIÓN DE FORMULARIO EN TIEMPO REAL
// ============================================
const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.required && this.value.trim() === '') {
            this.style.borderColor = '#e74c3c';
        } else if (this.type === 'email' && !isValidEmail(this.value)) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
    });
});

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Cerrar cualquier modal si lo hay
        console.log('Escape presionado');
    }
});