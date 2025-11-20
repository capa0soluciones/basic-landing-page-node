/**
 * Internationalization (i18n) Module
 * Multi-language support for the landing page
 */

// ========================================
// TRANSLATIONS
// ========================================

const translations = {
    en: {
        nav: {
            features: "Features",
            architecture: "Architecture",
            usecases: "Use Cases",
            contact: "Contact"
        },
        hero: {
            title: "Lorem Ipsum Dolor Sit Amet",
            subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
            getStarted: "Get Started",
            learnMore: "Learn More"
        },
        features: {
            title: "Main Features",
            feature1: {
                title: "⚡ Fast Performance",
                desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
            },
            feature2: {
                title: "🔧 Modular Design",
                desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip."
            },
            feature3: {
                title: "🧠 Smart Solutions",
                desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore."
            },
            feature4: {
                title: "🔒 Secure Infrastructure",
                desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."
            }
        },
        architecture: {
            title: "System Architecture",
            subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
            layer1: {
                title: "Input Layer:",
                desc: "Lorem ipsum dolor sit amet consectetur adipiscing."
            },
            layer2: {
                title: "Processing Engine:",
                desc: "Sed do eiusmod tempor incididunt ut labore."
            },
            layer3: {
                title: "Rules & Decisions:",
                desc: "Ut enim ad minim veniam quis nostrud."
            },
            layer4: {
                title: "Output Layer:",
                desc: "Excepteur sint occaecat cupidatat non proident."
            }
        },
        usecases: {
            title: "Use Cases",
            case1: {
                title: "📈 Data Analytics",
                desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do."
            },
            case2: {
                title: "🤖 Automation",
                desc: "Eiusmod tempor incididunt ut labore et dolore magna aliqua."
            },
            case3: {
                title: "🎯 Recommendations",
                desc: "Ut enim ad minim veniam quis nostrud exercitation ullamco."
            },
            case4: {
                title: "🛡️ Security Monitoring",
                desc: "Duis aute irure dolor in reprehenderit in voluptate velit."
            }
        },
        contact: {
            title: "Get In Touch",
            subtitle: "Fill out the form and we'll get back to you shortly",
            form: {
                name: "Full Name",
                namePlaceholder: "John Doe",
                email: "Email",
                emailPlaceholder: "you@company.com",
                message: "Message",
                messagePlaceholder: "Tell us about your project or needs...",
                submit: "Send Message",
                sending: "Sending..."
            },
            validation: {
                incomplete: "Incomplete fields",
                fillAll: "Please fill out all fields",
                invalidEmail: "Invalid email",
                validEmail: "Please enter a valid email address",
                nameShort: "Name too short",
                nameLong: "Name must be at least 2 characters",
                messageShort: "Message too short",
                messageLong: "Message must be at least 10 characters"
            },
            messages: {
                success: "Message sent!",
                successDesc: "Thank you for contacting us! We'll respond soon.",
                demoMode: "Message received",
                demoDesc: "Demo mode: Configure SMTP to send real emails",
                error: "Send error",
                errorDesc: "Error sending message. Please try again.",
                connectionError: "Connection error",
                connectionDesc: "Check your internet and try again.",
                formSuccess: "✓ Message sent successfully",
                formError: "Error sending message."
            }
        },
        footer: {
            copyright: "© 2025 Your Company Name"
        }
    },
    es: {
        nav: {
            features: "Características",
            architecture: "Arquitectura",
            usecases: "Casos de Uso",
            contact: "Contacto"
        },
        hero: {
            title: "Lorem Ipsum Dolor Sit Amet",
            subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
            getStarted: "Comenzar",
            learnMore: "Más Información"
        },
        features: {
            title: "Características Principales",
            feature1: {
                title: "⚡ Rendimiento Rápido",
                desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
            },
            feature2: {
                title: "🔧 Diseño Modular",
                desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip."
            },
            feature3: {
                title: "🧠 Soluciones Inteligentes",
                desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore."
            },
            feature4: {
                title: "🔒 Infraestructura Segura",
                desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."
            }
        },
        architecture: {
            title: "Arquitectura del Sistema",
            subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
            layer1: {
                title: "Capa de Entrada:",
                desc: "Lorem ipsum dolor sit amet consectetur adipiscing."
            },
            layer2: {
                title: "Motor de Procesamiento:",
                desc: "Sed do eiusmod tempor incididunt ut labore."
            },
            layer3: {
                title: "Reglas y Decisiones:",
                desc: "Ut enim ad minim veniam quis nostrud."
            },
            layer4: {
                title: "Capa de Salida:",
                desc: "Excepteur sint occaecat cupidatat non proident."
            }
        },
        usecases: {
            title: "Casos de Uso",
            case1: {
                title: "📈 Análisis de Datos",
                desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do."
            },
            case2: {
                title: "🤖 Automatización",
                desc: "Eiusmod tempor incididunt ut labore et dolore magna aliqua."
            },
            case3: {
                title: "🎯 Recomendaciones",
                desc: "Ut enim ad minim veniam quis nostrud exercitation ullamco."
            },
            case4: {
                title: "🛡️ Monitoreo de Seguridad",
                desc: "Duis aute irure dolor in reprehenderit in voluptate velit."
            }
        },
        contact: {
            title: "Contáctanos",
            subtitle: "Completa el formulario y te responderemos pronto",
            form: {
                name: "Nombre Completo",
                namePlaceholder: "Juan Pérez",
                email: "Correo Electrónico",
                emailPlaceholder: "tu@empresa.com",
                message: "Mensaje",
                messagePlaceholder: "Cuéntanos sobre tu proyecto o necesidades...",
                submit: "Enviar Mensaje",
                sending: "Enviando..."
            },
            validation: {
                incomplete: "Campos incompletos",
                fillAll: "Por favor completa todos los campos",
                invalidEmail: "Correo inválido",
                validEmail: "Por favor ingresa un correo válido",
                nameShort: "Nombre muy corto",
                nameLong: "El nombre debe tener al menos 2 caracteres",
                messageShort: "Mensaje muy corto",
                messageLong: "El mensaje debe tener al menos 10 caracteres"
            },
            messages: {
                success: "¡Mensaje enviado!",
                successDesc: "¡Gracias por contactarnos! Responderemos pronto.",
                demoMode: "Mensaje recibido",
                demoDesc: "Modo demo: Configura SMTP para enviar correos reales",
                error: "Error al enviar",
                errorDesc: "Error al enviar el mensaje. Por favor intenta de nuevo.",
                connectionError: "Error de conexión",
                connectionDesc: "Verifica tu internet e intenta de nuevo.",
                formSuccess: "✓ Mensaje enviado exitosamente",
                formError: "Error al enviar el mensaje."
            }
        },
        footer: {
            copyright: "© 2025 Tu Nombre de Empresa"
        }
    }
};

// ========================================
// i18n STATE AND FUNCTIONS
// ========================================

// Current language state
let currentLang = 'en';

/**
 * Get nested translation by path (e.g., "nav.features")
 * @param {string} path - Dot-notation path to translation key
 * @returns {string} - Translated text or path if not found
 */
window.getTranslation = function(path) {
    const keys = path.split('.');
    let value = translations[currentLang];
    
    for (const key of keys) {
        if (value && typeof value === 'object') {
            value = value[key];
        } else {
            return path; // Return path if translation not found
        }
    }
    
    return value || path;
};

/**
 * Update all translated elements on the page
 */
window.updateTranslations = function() {
    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = window.getTranslation(key);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = window.getTranslation(key);
        if (translation) {
            element.placeholder = translation;
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
    
    // Update button text state
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    if (btnText && !submitBtn.classList.contains('loading')) {
        btnText.textContent = window.getTranslation('contact.form.submit');
    }
};

/**
 * Change the current language
 * @param {string} lang - Language code (e.g., 'en', 'es')
 */
window.changeLanguage = function(lang) {
    if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        window.updateTranslations();
        
        // Update active state on language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }
};

/**
 * Initialize language system on page load
 * Detects browser language or loads saved preference
 */
window.initLanguage = function() {
    // Try to get language from localStorage
    const savedLang = localStorage.getItem('preferredLanguage');
    
    if (savedLang && translations[savedLang]) {
        currentLang = savedLang;
    } else {
        // Detect browser language
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith('es')) {
            currentLang = 'es';
        } else {
            currentLang = 'en';
        }
    }
    
    // Update translations
    window.updateTranslations();
    
    // Set active state on language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
        
        // Add click event listener
        btn.addEventListener('click', () => {
            window.changeLanguage(btn.dataset.lang);
        });
    });
};

/**
 * Get current language
 * @returns {string} Current language code
 */
window.getCurrentLanguage = function() {
    return currentLang;
};

/**
 * Get all available languages
 * @returns {Array<string>} Array of language codes
 */
window.getAvailableLanguages = function() {
    return Object.keys(translations);
};

