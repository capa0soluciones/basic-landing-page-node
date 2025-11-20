/**
 * Landing Page Template - Main JavaScript
 * Version: 1.0
 * 
 * Note: i18n functionality is in i18n.js
 */

// ========================================
// FORM SUBMISSION
// ========================================

// Form submission - GLOBAL con validación y toasts
window.sendForm = async function(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    
    // Limpiar clases de error anteriores
    [nameInput, emailInput, messageInput].forEach(input => {
        input.classList.remove('error', 'success');
    });
    
    // Validate empty fields
    if (!name || !email || !message) {
        showToast(
            window.getTranslation('contact.validation.incomplete'),
            window.getTranslation('contact.validation.fillAll'),
            'error'
        );
        if (!name) nameInput.classList.add('error');
        if (!email) emailInput.classList.add('error');
        if (!message) messageInput.classList.add('error');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast(
            window.getTranslation('contact.validation.invalidEmail'),
            window.getTranslation('contact.validation.validEmail'),
            'error'
        );
        emailInput.classList.add('error');
        return false;
    }
    
    // Name validation (minimum 2 characters)
    if (name.length < 2) {
        showToast(
            window.getTranslation('contact.validation.nameShort'),
            window.getTranslation('contact.validation.nameLong'),
            'error'
        );
        nameInput.classList.add('error');
        return false;
    }
    
    // Message validation (minimum 10 characters)
    if (message.length < 10) {
        showToast(
            window.getTranslation('contact.validation.messageShort'),
            window.getTranslation('contact.validation.messageLong'),
            'error'
        );
        messageInput.classList.add('error');
        return false;
    }
    
    // Todo OK - marcar como success
    [nameInput, emailInput, messageInput].forEach(input => {
        input.classList.add('success');
    });
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    if (btnText) btnText.textContent = window.getTranslation('contact.form.sending');
    
    try {
        
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            if (data.demo) {
                showToast(
                    window.getTranslation('contact.messages.demoMode'),
                    window.getTranslation('contact.messages.demoDesc'),
                    'info',
                    6000
                );
            } else {
                showToast(
                    window.getTranslation('contact.messages.success'),
                    window.getTranslation('contact.messages.successDesc'),
                    'success',
                    5000
                );
            }
            
            // Clear form
            document.getElementById('contactForm').reset();
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove('success');
            });
            
            // Show message in form as well
            showFormMessage(window.getTranslation('contact.messages.formSuccess'), 'success');
        } else {
            showToast(
                window.getTranslation('contact.messages.error'),
                data.error || window.getTranslation('contact.messages.errorDesc'),
                'error'
            );
            showFormMessage(
                data.error || window.getTranslation('contact.messages.formError'),
                'error'
            );
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove('success');
            });
        }
    } catch (error) {
        showToast(
            window.getTranslation('contact.messages.connectionError'),
            window.getTranslation('contact.messages.connectionDesc'),
            'error'
        );
        showFormMessage(
            window.getTranslation('contact.messages.connectionError') + '. ' + window.getTranslation('contact.messages.connectionDesc'),
            'error'
        );
        [nameInput, emailInput, messageInput].forEach(input => {
            input.classList.remove('success');
        });
    } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        if (btnText) btnText.textContent = window.getTranslation('contact.form.submit');
    }
    
    return false;
};

// Toast notification system
window.showToast = function(title, message, type = 'info', duration = 5000) {
    
    const container = document.getElementById('toastContainer');
    if (!container) {
        return;
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
        error: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
        info: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.info}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        <button class="toast-close">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
        </button>
    `;
    
    container.appendChild(toast);
    
    // Agregar event listener al botón de cerrar
    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        });
    }
    
    if (duration > 0) {
        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
    
    return toast;
};

// Helper function
window.showFormMessage = function(text, type) {
    const formMessage = document.getElementById('formMessage');
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className = 'form-message-modern show ' + type;
};

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize language system (from i18n.js)
    if (typeof window.initLanguage === 'function') {
        window.initLanguage();
    }
    
    // AGREGAR EVENT LISTENER AL FORMULARIO
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', window.sendForm);
    }
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.navbar nav a');
    
    if (!navbar || !hamburger || !navMenu) {
        return;
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Smooth scroll to top when clicking logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.feature-item, .usecase-item, .section h2, .architecture-box, .contact-form, .fade-in'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add fade-in class
    const architectureBox = document.querySelector('.architecture-box');
    const contactFormContainer = document.querySelector('.contact-form');
    
    if (architectureBox) {
        architectureBox.classList.add('fade-in');
    }
    
    if (contactFormContainer) {
        contactFormContainer.classList.add('fade-in');
    }
    

    
    // Initialize Neural Network Animation
    initNeuralNetwork();
});

// Neural Network Animation - Modern & Clean
function initNeuralNetwork() {
    const container = document.getElementById('neuralNetwork');
    if (!container) return;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    container.appendChild(canvas);
    
    let width = container.offsetWidth;
    let height = container.offsetHeight;
    canvas.width = width;
    canvas.height = height;
    
    // Color palette - Nueva paleta con rojo principal
    const colors = {
        primary: { r: 222, g: 36, b: 28 },      // #de241c - Rojo principal
        secondary: { r: 148, g: 148, b: 140 },  // #94948c - Gris
        accent: { r: 124, g: 118, b: 112 }      // #7c7670 - Gris oscuro
    };
    
    // Nodes configuration - Más nodos para efecto más denso
    const nodes = [];
    const nodeCount = 50;
    const maxDistance = 200;
    
    // Create nodes con diferentes tipos
    for (let i = 0; i < nodeCount; i++) {
        const type = Math.random() > 0.7 ? 'primary' : (Math.random() > 0.5 ? 'secondary' : 'accent');
        nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: type === 'primary' ? Math.random() * 2 + 2 : Math.random() * 1.5 + 1,
            pulsePhase: Math.random() * Math.PI * 2,
            pulseSpeed: 0.01 + Math.random() * 0.02,
            type: type,
            connections: []
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        
        // Update and draw nodes
        nodes.forEach((node, i) => {
            // Update position
            node.x += node.vx;
            node.y += node.vy;
            
            // Bounce off edges with smooth transition
            if (node.x < 0 || node.x > width) {
                node.vx *= -1;
                node.x = Math.max(0, Math.min(width, node.x));
            }
            if (node.y < 0 || node.y > height) {
                node.vy *= -1;
                node.y = Math.max(0, Math.min(height, node.y));
            }
            
            // Pulse effect
            node.pulsePhase += node.pulseSpeed;
            const pulse = Math.sin(node.pulsePhase) * 0.5 + 0.5;
            
            // Find and draw connections
            node.connections = [];
            nodes.forEach((otherNode, j) => {
                if (i >= j) return; // Evitar duplicados
                
                const dx = node.x - otherNode.x;
                const dy = node.y - otherNode.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    node.connections.push({ node: otherNode, distance });
                    
                    // Calcular opacidad basada en distancia
                    const opacity = (1 - distance / maxDistance) * 0.5;
                    
                    // Color de la línea según tipo de nodos
                    let color = colors.accent;
                    if (node.type === 'primary' || otherNode.type === 'primary') {
                        color = colors.primary;
                    } else if (node.type === 'secondary' || otherNode.type === 'secondary') {
                        color = colors.secondary;
                    }
                    
                    // Gradiente para las líneas
                    const gradient = ctx.createLinearGradient(node.x, node.y, otherNode.x, otherNode.y);
                    gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`);
                    gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity * 1.2})`);
                    gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`);
                    
                    // Draw connection line con ancho variable
                    ctx.beginPath();
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = opacity * 2 + 0.5;
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(otherNode.x, otherNode.y);
                    ctx.stroke();
                    
                    // Efecto de "datos fluyendo" en algunas líneas
                    if (Math.random() > 0.95) {
                        const progress = (Date.now() % 2000) / 2000;
                        const pointX = node.x + (otherNode.x - node.x) * progress;
                        const pointY = node.y + (otherNode.y - node.y) * progress;
                        
                        ctx.beginPath();
                        ctx.arc(pointX, pointY, 1.5, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(${colors.primary.r}, ${colors.primary.g}, ${colors.primary.b}, 0.8)`;
                        ctx.fill();
                    }
                }
            });
            
            // Seleccionar color del nodo
            const nodeColor = colors[node.type];
            
            // Draw outer glow (más grande para nodos primarios)
            const glowSize = node.type === 'primary' ? 8 : 5;
            const gradient = ctx.createRadialGradient(
                node.x, node.y, 0,
                node.x, node.y, node.radius + glowSize
            );
            gradient.addColorStop(0, `rgba(${nodeColor.r}, ${nodeColor.g}, ${nodeColor.b}, ${0.3 + pulse * 0.3})`);
            gradient.addColorStop(1, `rgba(${nodeColor.r}, ${nodeColor.g}, ${nodeColor.b}, 0)`);
            
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius + glowSize, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Draw main node
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${nodeColor.r}, ${nodeColor.g}, ${nodeColor.b}, ${0.7 + pulse * 0.3})`;
            ctx.fill();
            
            // Inner highlight
            ctx.beginPath();
            ctx.arc(node.x - node.radius * 0.3, node.y - node.radius * 0.3, node.radius * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + pulse * 0.2})`;
            ctx.fill();
        });
        
        requestAnimationFrame(draw);
    }
    
    // Handle resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            width = container.offsetWidth;
            height = container.offsetHeight;
            canvas.width = width;
            canvas.height = height;
        }, 100);
    });
    
    draw();
}

