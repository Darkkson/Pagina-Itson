// ==========================================
// DOM CONTENT LOADED
// ==========================================
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // THEME TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Cargar tema guardado o usar el predeterminado
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Manejar clic en el botón de tema
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            
            // Animación de transición suave
            document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        });
    }
    
    // Actualizar el ícono del botón según el tema
    function updateThemeIcon(theme) {
        if (themeToggle) {
            themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
            themeToggle.setAttribute('aria-label', 
                theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'
            );
        }
    }

    // ==========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==========================================
    // ACTIVE NAVIGATION LINK
    // ==========================================
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        if (linkPath === currentLocation ||
            (currentLocation.endsWith('/') && linkPath.endsWith('index.html'))) {
            link.classList.add('active');
        }
    });

    // ==========================================
    // ANIMATED STATISTICS COUNTER
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // ==========================================
    // CURRICULUM TABS
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            // Show corresponding content
            const tabId = button.getAttribute('data-tab');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ==========================================
    // INTERACTIVE TOPIC CARDS
    // ==========================================
    const topicCards = document.querySelectorAll('.topic-card');

    topicCards.forEach(card => {
        card.addEventListener('click', () => {
            const details = card.querySelector('.topic-details');
            const preview = card.querySelector('.topic-preview');
            
            if (details && preview) {
                // Toggle visibility
                const isVisible = details.style.display === 'block';
                
                // Close all other cards
                topicCards.forEach(otherCard => {
                    const otherDetails = otherCard.querySelector('.topic-details');
                    const otherPreview = otherCard.querySelector('.topic-preview');
                    if (otherDetails && otherPreview) {
                        otherDetails.style.display = 'none';
                        otherPreview.style.display = 'block';
                        otherCard.style.transform = 'scale(1)';
                    }
                });
                
                // Toggle current card
                if (!isVisible) {
                    details.style.display = 'block';
                    preview.style.display = 'none';
                    card.style.transform = 'scale(1.02)';
                    
                    // Smooth scroll to card
                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else {
                    details.style.display = 'none';
                    preview.style.display = 'block';
                    card.style.transform = 'scale(1)';
                }
            }
        });

        // Add hover effect
        card.style.cursor = 'pointer';
        card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        
        card.addEventListener('mouseenter', () => {
            if (card.querySelector('.topic-details').style.display !== 'block') {
                card.style.transform = 'translateY(-5px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (card.querySelector('.topic-details').style.display !== 'block') {
                card.style.transform = 'translateY(0)';
            }
        });
    });

    // ==========================================
    // FAQ ACCORDION
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================
    // CONTACT FORM VALIDATION & SUBMISSION
    // ==========================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Basic validation
            let isValid = true;
            let errorMessage = '';

            // Check required fields
            const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'period'];
            requiredFields.forEach(field => {
                const input = contactForm.querySelector(`[name="${field}"]`);
                if (!input.value.trim()) {
                    isValid = false;
                    errorMessage += `El campo ${field} es requerido.\n`;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '#e5e7eb';
                }
            });

            // Email validation
            const emailInput = contactForm.querySelector('[name="email"]');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value && !emailRegex.test(emailInput.value)) {
                isValid = false;
                errorMessage += 'Por favor, ingresa un correo electrónico válido.\n';
                emailInput.style.borderColor = '#ef4444';
            }

            // Phone validation (basic)
            const phoneInput = contactForm.querySelector('[name="phone"]');
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (phoneInput.value && !phoneRegex.test(phoneInput.value)) {
                isValid = false;
                errorMessage += 'Por favor, ingresa un número de teléfono válido.\n';
                phoneInput.style.borderColor = '#ef4444';
            }

            // Terms checkbox
            const termsCheckbox = contactForm.querySelector('[name="terms"]');
            if (termsCheckbox && !termsCheckbox.checked) {
                isValid = false;
                errorMessage += 'Debes aceptar recibir información.\n';
            }

            if (isValid) {
                // Show success message
                showNotification(
                    '¡Solicitud Enviada!',
                    `Gracias ${data.firstName}, hemos recibido tu solicitud. Un asesor se pondrá en contacto contigo pronto a ${data.email}.`,
                    'success'
                );

                // Reset form
                contactForm.reset();

                // Reset border colors
                contactForm.querySelectorAll('input, select, textarea').forEach(input => {
                    input.style.borderColor = '#e5e7eb';
                });
            } else {
                showNotification('Error', errorMessage, 'error');
            }
        });

        // Real-time validation feedback
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function () {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.style.borderColor = '#ef4444';
                } else {
                    this.style.borderColor = '#10b981';
                }
            });

            input.addEventListener('focus', function () {
                this.style.borderColor = '#2563eb';
            });
        });
    }

    // ==========================================
    // NOTIFICATION SYSTEM
    // ==========================================
    function showNotification(title, message, type = 'info') {
        // Remove existing notifications
        const existingNotif = document.querySelector('.notification');
        if (existingNotif) {
            existingNotif.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
        `;

        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
            zIndex: '10000',
            display: 'flex',
            gap: '1rem',
            maxWidth: '400px',
            animation: 'slideInRight 0.3s ease'
        });

        // Add animation keyframes
        if (!document.querySelector('#notification-animations')) {
            const style = document.createElement('style');
            style.id = 'notification-animations';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(400px);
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
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Style close button
        const closeBtn = notification.querySelector('.notification-close');
        Object.assign(closeBtn.style, {
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '1.5rem',
            cursor: 'pointer',
            padding: '0',
            lineHeight: '1'
        });

        // Close functionality
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // ==========================================
    // SCROLL ANIMATIONS
    // ==========================================
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .spec-card, .info-card');

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';

                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.6s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);

                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px'
        });

        elements.forEach(element => {
            scrollObserver.observe(element);
        });
    };

    animateOnScroll();

    // ==========================================
    // SCROLL INDICATOR (HERO)
    // ==========================================
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // TECH BADGE ANIMATIONS
    // ==========================================
    const techBadges = document.querySelectorAll('.tech-badge');
    techBadges.forEach((badge, index) => {
        badge.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
        badge.style.opacity = '0';
    });

    // Add fadeInUp animation if not exists
    if (!document.querySelector('#tech-badge-animations')) {
        const style = document.createElement('style');
        style.id = 'tech-badge-animations';
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ==========================================
    // CONSOLE MESSAGE
    // ==========================================
    console.log('%c¡Bienvenido a Ingeniería en Software! 🎓',
        'font-size: 20px; font-weight: bold; color: #2563eb;');
    console.log('%c¿Interesado en el código? ¡Esta podría ser tu carrera!',
        'font-size: 14px; color: #6b7280;');

});

// ==========================================
// LEGACY BROWSER SUPPORT
// ==========================================
if (!window.IntersectionObserver) {
    console.warn('IntersectionObserver not supported. Some animations may not work.');
}

document.addEventListener("DOMContentLoaded", function () {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Quitar clase active de todos los botones
            tabButtons.forEach(btn => btn.classList.remove("active"));

            // Quitar clase active de todos los contenidos
            tabContents.forEach(content => content.classList.remove("active"));

            // Activar el botón seleccionado
            button.classList.add("active");

            // Mostrar el contenido correspondiente
            const tabId = button.getAttribute("data-tab");
            document.getElementById(tabId).classList.add("active");
        });
    });
});
