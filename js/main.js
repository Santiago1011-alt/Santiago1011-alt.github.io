/**
 * DOCTOR FANTASMA - JAVASCRIPT MAIN FILE
 * Versión: 2.0
 * Última actualización: Julio 2026
 * 
 * Funcionalidades:
 * - Navegación responsive
 * - Chatbot de diagnóstico
 * - Formulario de registro
 * - Efectos de scroll
 */

// ========================================
// 1. VARIABLES GLOBALES
// ========================================
const chatResponses = {
    // FRENOS
    'ruido_frenos': `🔍 DIAGNÓSTICO: Ruido al Frenar

✅ POSIBLES CAUSAS:
1. Pastillas de freno desgastadas (80% probabilidad)
2. Discos rayados o deformados
3. Falta de lubricación en calipers
4. Sensor de desgaste activado

⚠️ RECOMENDACIÓN:
- Revisión inmediata de pastillas y discos
- Si el ruido es metálico agudo: URGENTE
- Evita frenadas bruscas

💰 COSTO ESTIMADO:
- Revisión: GRATIS
- Cambio de pastillas: $800-$1500
- Rectificación de discos: $600-$1200

¿Quieres agendar una cita para revisión?`,

    'vibracion': `🔍 DIAGNÓSTICO: Vibración al Frenar

✅ POSIBLES CAUSAS:
1. Discos de freno deformados (70% probabilidad)
2. Llantas desbalanceadas
3. Pastillas con desgaste irregular
4. Mazarotas o baleros dañados

⚠️ RECOMENDACIÓN:
- NO viajar a altas velocidades
- Evitar frenadas bruscas
- Revisión prioritaria de discos y llantas

💰 COSTO ESTIMADO:
- Balanceo de llantas: $300-$500
- Rectificación de discos: $600-$1200
- Cambio de discos: $1500-$3000

¿Te gustaría reservar una cita?`,

    'freno_bajo': `🔍 DIAGNÓSTICO: Pedal de Freno Bajo

✅ POSIBLES CAUSAS:
1. Nivel bajo de líquido de frenos
2. Aire en el sistema hidráulico
3. Fuga en mangueras o cilindros
4. Cilindro maestro dañado

⚠️ RECOMENDACIÓN:
- ⚠️ PELIGROSO - No conducir el vehículo
- Revisar nivel de líquido inmediatamente
- Buscar fugas visibles bajo el auto

💰 COSTO ESTIMADO:
- Purga de frenos: $400-$700
- Cambio de líquido: $500-$800
- Reparación de fuga: $800-$2000

¡Esto es urgente! ¿Quieres agendar cita ahora?`,

    'ruido_suspension': `🔍 DIAGNÓSTICO: Ruidos en Suspensión

✅ POSIBLES CAUSAS:
1. Amortiguadores gastados (60% probabilidad)
2. Bujes de horquilla dañados
3. Terminales de dirección flojas
4. Resortes rotos o fatigados

⚠️ RECOMENDACIÓN:
- Evitar baches y reducir velocidad
- Revisar fugas en amortiguadores
- Verificar holgura en dirección

💰 COSTO ESTIMADO:
- Cambio de amortiguadores (par): $2500-$4500
- Bujes de horquilla: $800-$1500
- Terminales: $600-$1200

¿Te gustaría una revisión?`,

    'direccion_pesada': `🔍 DIAGNÓSTICO: Dirección Pesada

✅ POSIBLES CAUSAS:
1. Nivel bajo de líquido de dirección
2. Bomba hidráulica dañada
3. Cremallera con fuga
4. Llantas con baja presión

⚠️ RECOMENDACIÓN:
- Revisar nivel de líquido primero
- Checar presión de llantas
- Escuchar ruidos de la bomba

💰 COSTO ESTIMADO:
- Cambio de líquido: $400-$700
- Bomba de dirección: $1800-$3500
- Reparación de cremallera: $2000-$4000

¿Quieres que revisemos tu dirección?`,

    'desgaste_llantas': `🔍 DIAGNÓSTICO: Desgaste Irregular de Llantas

✅ POSIBLES CAUSAS:
1. Falta de alineación (75% probabilidad)
2. Amortiguadores dañados
3. Presión incorrecta de llantas
4. Terminales o bujes flojos

⚠️ RECOMENDACIÓN:
- Revisar presión semanalmente
- Necesita alineación urgente
- Rotar llantas cada 10,000 km

💰 COSTO ESTIMADO:
- Alineación: $400-$700
- Balanceo: $300-$500
- Llantas nuevas (desde): $1200 c/u

¿Te hacemos alineación y balanceo?`,

    'golpes': `🔍 DIAGNÓSTICO: Golpes en Suspensión

✅ POSIBLES CAUSAS:
1. Amortiguadores descargados
2. Bujes de barra estabilizadora
3. Horquillas con juego
4. Resortes asentados

⚠️ RECOMENDACIÓN:
- Reducir velocidad en baches
- Revisar fugas en amortiguadores
- Verificar tornillería de suspensión

💰 COSTO ESTIMADO:
- Bujes de barra: $500-$900
- Amortiguadores: $2500-$4500 (par)

¿Quieres agendar revisión?`,

    'hola': `¡Hola! 👋 Soy el asistente de diagnóstico del Doctor Fantasma.

Cuéntame, ¿qué problema tiene tu auto? Por ejemplo:
- "Ruido al frenar"
- "Vibración en el volante"
- "Golpes en baches"
- "Dirección pesada"

O selecciona un síntoma de los cuadros de arriba.`,

    'gracias': `¡De nada! 🙌 Aquí para ayudarte con frenos y suspensión.

¿Quieres agendar una cita? Ve a la sección de Registro o llámanos al 961 123 4567.`,

    'cita': `📅 Para agendar cita tienes 3 opciones:

1️⃣ Ve a la sección "Registro" y llena tus datos
2️⃣ Llama al 📞 961 123 4567
3️⃣ Manda WhatsApp al 💬 961 987 6543

¡Te esperamos!`,

    'precio': `💰 LOS PRECIOS VARÍAN según:
- Modelo del auto
- Marca de repuestos
- Nivel de desgaste

✅ REVISIÓN: GRATIS
✅ DIAGNÓSTICO: SIN COSTO

Te damos presupuesto exacto después de revisar tu auto sin compromiso.`,

    'frenos': `🔍 PROBLEMAS COMUNES DE FRENOS:

1️⃣ Ruido al frenar → Pastillas gastadas
2️⃣ Vibración → Discos deformados
3️⃣ Pedal bajo → Fuga o aire en sistema
4️⃣ Pedal duro → Booster dañado

¿Cuál es tu síntoma específico?`,

    'suspension': `🔍 PROBLEMAS COMUNES DE SUSPENSIÓN:

1️⃣ Golpes en baches → Amortiguadores
2️⃣ Dirección pesada → Bomba o líquido
3️⃣ Desgaste de llantas → Alineación
4️⃣ Ruidos → Bujes o terminales

¿Qué síntoma presenta tu auto?`,

    'default': `Entiendo tu preocupación. Para darte un diagnóstico más preciso, necesito más detalles.

❓ ¿Puedes describir mejor el problema?

Por ejemplo:
- ¿Cuándo ocurre? (al frenar, en baches, siempre)
- ¿Qué tipo de ruido? (chirrido, golpe, rechinido)
- ¿Dónde lo sientes? (volante, pedal, asiento)

O selecciona un síntoma de los cuadros de arriba 👆`
};

// ========================================
// 2. INICIALIZACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos los módulos
    initNavigation();
    initChatbot();
    initForm();
    initScrollEffects();
    initSmoothScroll();
});

// ========================================
// 3. NAVEGACIÓN
// ========================================
function initNavigation() {
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle móvil
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Efecto scroll en navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(function(section) {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                });
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    });
}

// ========================================
// 4. CHATBOT
// ========================================
function initChatbot() {
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const symptomCards = document.querySelectorAll('.symptom-card');

    if (!chatMessages || !userInput) return;

    // Mensaje de bienvenida
    setTimeout(function() {
        addMessage('💡 TIP: Selecciona un síntoma de los cuadros para diagnóstico rápido y específico con costos estimados.', 'bot');
    }, 2000);

    // Event listeners para tarjetas de síntomas
    symptomCards.forEach(function(card) {
        card.addEventListener('click', function() {
            const symptom = this.getAttribute('data-symptom');
            selectSymptom(symptom);
        });
    });

    // Event listener para botón enviar
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    // Event listener para tecla Enter
    if (userInput) {
        userInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        });
    }

    function selectSymptom(symptom) {
        const response = chatResponses[symptom] || chatResponses.default;
        
        // Mostrar mensaje del usuario
        addMessage(symptom.replace('_', ' ').toUpperCase(), 'user');
        
        // Respuesta del bot con delay
        setTimeout(function() {
            addMessage(response, 'bot');
        }, 600);
    }

    function sendMessage() {
        const message = userInput.value.trim();
        
        if (message) {
            // Mostrar mensaje del usuario
            addMessage(message, 'user');
            
            // Buscar respuesta
            const messageLower = message.toLowerCase();
            let response = chatResponses.default;
            
            for (const key in chatResponses) {
                if (messageLower.indexOf(key) !== -1) {
                    response = chatResponses[key];
                    break;
                }
            }
            
            // Respuesta del bot
            setTimeout(function() {
                addMessage(response, 'bot');
            }, 600);
            
            // Limpiar input
            userInput.value = '';
        }
    }

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message message-' + type;
        
        if (type === 'bot') {
            messageDiv.innerHTML = '<i class="fas fa-robot"></i><span>' + text.replace(/\n/g, '<br>') + '</span>';
        } else {
            messageDiv.innerHTML = '<span>' + text + '</span>';
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// ========================================
// 5. FORMULARIO
// ========================================
function initForm() {
    const form = document.getElementById('clientForm');
    
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validar formulario
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        
        // Obtener datos
        const nombre = document.getElementById('nombre').value;
        const telefono = document.getElementById('telefono').value;
        const email = document.getElementById('email').value;
        const modelo = document.getElementById('modelo').value;
        const servicio = document.getElementById('servicio').value;
        const fecha = document.getElementById('fecha').value;
        const problema = document.getElementById('problema').value;
        
        // Mostrar confirmación
        const mensaje = '¡Gracias ' + nombre + '!\\n\\n' +
                       '✅ SOLICITUD ENVIADA:\\n' +
                       '📞 Tel: ' + telefono + '\\n' +
                       '📧 Email: ' + email + '\\n' +
                       '🚗 Auto: ' + modelo + '\\n' +
                       '🔧 Servicio: ' + servicio.toUpperCase() + '\\n' +
                       '📅 Fecha: ' + fecha + '\\n' +
                       '⚠️ Problema: ' + problema + '\\n\\n' +
                       '📱 Te contactaremos al ' + telefono + ' en menos de 24 horas para confirmar tu cita.';
        
        alert(mensaje);
        
        // Resetear formulario
        form.reset();
    });
}

// ========================================
// 6. EFECTOS DE SCROLL
// ========================================
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos
    const elementsToAnimate = document.querySelectorAll('.method-card, .service-card, .symptom-card, .testimonial-card, .contact-card');
    
    elementsToAnimate.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ========================================
// 7. SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.startsWith('#')) {
                event.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ========================================
// 8. UTILIDADES
// ========================================

// Prevenir recarga en enlaces vacíos
document.querySelectorAll('a[href="#"]').forEach(function(link) {
    link.addEventListener('click', function(event) {
        event.preventDefault();
    });
});

// Lazy loading para iframes
document.addEventListener('DOMContentLoaded', function() {
    const iframes = document.querySelectorAll('iframe');
    
    iframes.forEach(function(iframe) {
        const src = iframe.getAttribute('src');
        iframe.setAttribute('data-src', src);
        iframe.removeAttribute('src');
    });
    
    const iframeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const iframe = entry.target;
                const src = iframe.getAttribute('data-src');
                
                if (src) {
                    iframe.setAttribute('src', src);
                    iframe.removeAttribute('data-src');
                    iframeObserver.unobserve(iframe);
                }
            }
        });
    });
    
    iframes.forEach(function(iframe) {
        iframeObserver.observe(iframe);
    });
});