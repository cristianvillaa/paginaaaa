/// ============================================
// RIO TECH SOLUCIONES - script.js ACTUALIZADO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    console.log('🚀 RioTech Soluciones - Sistema de interacción listo');
    
    // Configuración Global
    const MI_WHATSAPP = "5492920620407"; 

    // ============================================
    // 1. MENU HAMBURGUESA MOVIL
    // ============================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ============================================
    // 2. NAVEGACION SUAVE
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // ============================================
    // 3. HEADER INTELIGENTE
    // ============================================
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            header.style.background = "#ffffff";
            header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
        } else {
            header.style.background = "#ffffff";
            header.style.boxShadow = "none";
        }
        
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // ============================================
    // 4. FORMULARIO CONTACTO -> WHATSAPP REAL
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = this.querySelector('input[placeholder*="Nombre"]').value;
            const consulta = this.querySelector('textarea').value;
            
            const whatsappMsg = `👋 *Consulta desde la Web*\n\n` +
                                `📝 *Nombre:* ${nombre}\n` +
                                `💬 *Mensaje:* ${consulta}`;
            
            const whatsappUrl = `https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(whatsappMsg)}`;
            
            window.open(whatsappUrl, '_blank');
            this.reset();
        });
    }

    // ============================================
    // 5. BOTON FLOTANTE WHATSAPP (Estilizado)
    // ============================================
    const floatingBtn = document.createElement('a');
    floatingBtn.href = `https://wa.me/${MI_WHATSAPP}`;
    floatingBtn.className = 'floating-whatsapp';
    floatingBtn.target = '_blank';
    floatingBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    document.body.appendChild(floatingBtn);

    // Estilos dinámicos para el botón flotante
    const style = document.createElement('style');
    style.textContent = `
        .floating-whatsapp {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background-color: #25d366;
            color: #fff !important;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 30px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            z-index: 9999;
            transition: all 0.3s ease;
            text-decoration: none;
        }
        .floating-whatsapp:hover {
            transform: scale(1.1);
            background-color: #128c7e;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // 6. ANIMACIONES AL HACER SCROLL
    // ============================================
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.servicio-card, .contacto-item').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });
});