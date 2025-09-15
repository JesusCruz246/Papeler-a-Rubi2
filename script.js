// Funcionalidad de navegación por categorías
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, inicializando navegación...');
    
    const navButtons = document.querySelectorAll('.nav-btn');
    const menuSections = document.querySelectorAll('.menu-section');
    
    console.log('Botones encontrados:', navButtons.length);
    console.log('Secciones encontradas:', menuSections.length);
    
    // Verificar que tenemos elementos
    if (navButtons.length === 0) {
        console.error('No se encontraron botones de navegación');
        return;
    }
    
    if (menuSections.length === 0) {
        console.error('No se encontraron secciones del menú');
        return;
    }
    
    // Mostrar la sección "Todo" por defecto
    showAllSections();
    
    // Configurar botones
    navButtons.forEach((button, index) => {
        const category = button.getAttribute('data-category');
        console.log(`Configurando botón ${index} (${category}):`, button.textContent.trim());
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const category = this.getAttribute('data-category');
            console.log('=== CLICK EN BOTÓN ===');
            console.log('Categoría seleccionada:', category);
            console.log('Botón clickeado:', this.textContent.trim());
            
            // Remover clase active de todos los botones
            navButtons.forEach(btn => {
                btn.classList.remove('active');
                console.log('Removiendo active de:', btn.textContent.trim());
            });
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            console.log('Agregando active a:', this.textContent.trim());
            
            // Ocultar todas las secciones
            menuSections.forEach(section => {
                section.classList.remove('active');
                console.log('Ocultando sección:', section.getAttribute('data-category'));
            });
            
            if (category === 'all') {
                console.log('Mostrando todas las secciones');
                showAllSections();
            } else {
                // Mostrar solo la sección seleccionada
                const targetSection = document.querySelector(`.menu-section[data-category="${category}"]`);
                console.log('Buscando sección con categoría:', category);
                console.log('Sección objetivo encontrada:', targetSection);
                
                if (targetSection) {
                    targetSection.classList.add('active');
                    console.log('✅ Sección mostrada:', category);
                } else {
                    console.error('❌ No se encontró la sección para la categoría:', category);
                }
            }
            
            // Verificar estado final
            setTimeout(() => {
                const activeSections = document.querySelectorAll('.menu-section.active');
                console.log('Secciones activas después del click:', activeSections.length);
                activeSections.forEach(section => {
                    console.log('- Sección activa:', section.getAttribute('data-category'));
                });
            }, 100);
        });
    });
    
    function showAllSections() {
        console.log('Mostrando todas las secciones...');
        menuSections.forEach(section => {
            section.classList.add('active');
            console.log('Activando sección:', section.getAttribute('data-category'));
        });
    }
});

// Efectos de hover mejorados para los elementos del menú
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        // Efecto de entrada
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(255, 105, 180, 0.3)';
            
            // Efecto de brillo en el emoji
            const emoji = this.querySelector('.item-image');
            emoji.style.transform = 'scale(1.2) rotate(10deg)';
            emoji.style.filter = 'drop-shadow(0 0 10px rgba(255, 105, 180, 0.5))';
        });
        
        // Efecto de salida
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            
            // Restaurar emoji
            const emoji = this.querySelector('.item-image');
            emoji.style.transform = 'scale(1) rotate(0deg)';
            emoji.style.filter = 'none';
        });
        
        // Efecto de click
        item.addEventListener('click', function() {
            this.style.transform = 'translateY(-5px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            }, 150);
            
            // Crear efecto de partículas
            createParticles(this);
        });
    });
});

// Función para crear efecto de partículas
function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '✨';
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.fontSize = '20px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        particle.style.animation = `particleFloat ${1 + Math.random()}s ease-out forwards`;
        
        document.body.appendChild(particle);
        
        // Remover la partícula después de la animación
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Agregar estilos CSS para las partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0.5) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Efecto de scroll suave
document.addEventListener('DOMContentLoaded', function() {
    // Agregar efecto de parallax sutil al header
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        const magicWand = document.querySelector('.magic-wand');
        
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
        
        if (magicWand) {
            magicWand.style.transform = `rotate(${scrolled * 0.1}deg)`;
        }
    });
});

// Efecto de carga inicial
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Efecto de teclado para navegación
document.addEventListener('keydown', function(e) {
    const navButtons = document.querySelectorAll('.nav-btn');
    const currentActive = document.querySelector('.nav-btn.active');
    let currentIndex = Array.from(navButtons).indexOf(currentActive);
    
    if (e.key === 'ArrowLeft' && currentIndex > 0) {
        navButtons[currentIndex - 1].click();
    } else if (e.key === 'ArrowRight' && currentIndex < navButtons.length - 1) {
        navButtons[currentIndex + 1].click();
    }
});

// Efecto de sonido visual (sin audio real)
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Crear ondas de sonido visuales
            createSoundWaves(this);
        });
    });
});

function createSoundWaves(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 3; i++) {
        const wave = document.createElement('div');
        wave.style.position = 'fixed';
        wave.style.left = centerX + 'px';
        wave.style.top = centerY + 'px';
        wave.style.width = '20px';
        wave.style.height = '20px';
        wave.style.border = '2px solid #ff69b4';
        wave.style.borderRadius = '50%';
        wave.style.pointerEvents = 'none';
        wave.style.zIndex = '999';
        wave.style.animation = `soundWave ${0.8 + i * 0.2}s ease-out forwards`;
        wave.style.transform = 'translate(-50%, -50%)';
        
        document.body.appendChild(wave);
        
        setTimeout(() => {
            wave.remove();
        }, 1000);
    }
}

// Agregar estilos para las ondas de sonido
const soundStyle = document.createElement('style');
soundStyle.textContent = `
    @keyframes soundWave {
        0% {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        100% {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(soundStyle);

// Efecto de cursor personalizado
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = '✨';
    cursor.style.position = 'fixed';
    cursor.style.fontSize = '20px';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.transition = 'all 0.1s ease';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Efecto especial cuando el cursor está sobre elementos interactivos
    const interactiveElements = document.querySelectorAll('.nav-btn, .menu-item');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.style.transform = 'scale(1.5) rotate(15deg)';
            cursor.style.filter = 'drop-shadow(0 0 10px rgba(255, 105, 180, 0.8))';
        });
        
        element.addEventListener('mouseleave', function() {
            cursor.style.transform = 'scale(1) rotate(0deg)';
            cursor.style.filter = 'none';
        });
    });
});

// Efectos interactivos para los elementos de la esquina
document.addEventListener('DOMContentLoaded', function() {
    const diamondIcon = document.querySelector('.diamond-icon');
    const bowIcon = document.querySelector('.bow-icon');
    const rubiText = document.querySelector('.rubi-text');
    
    // Efecto de hover en el diamante
    if (diamondIcon) {
        diamondIcon.addEventListener('mouseenter', function() {
            this.style.animation = 'diamondGlow 0.5s ease-in-out infinite';
            this.style.transform = 'scale(1.3) rotate(15deg)';
        });
        
        diamondIcon.addEventListener('mouseleave', function() {
            this.style.animation = 'diamondGlow 2s ease-in-out infinite';
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // Efecto de hover en el lazo
    if (bowIcon) {
        bowIcon.addEventListener('mouseenter', function() {
            this.style.animation = 'bowSwing 0.8s ease-in-out infinite';
            this.style.transform = 'scale(1.3) rotate(20deg)';
        });
        
        bowIcon.addEventListener('mouseleave', function() {
            this.style.animation = 'bowSwing 3s ease-in-out infinite';
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // Efecto de hover en el texto RUBI
    if (rubiText) {
        rubiText.addEventListener('mouseenter', function() {
            this.style.animation = 'textShimmer 0.6s ease-in-out infinite';
            this.style.transform = 'scale(1.2)';
            this.style.color = '#00bfff';
        });
        
        rubiText.addEventListener('mouseleave', function() {
            this.style.animation = 'textShimmer 2.5s ease-in-out infinite';
            this.style.transform = 'scale(1)';
            this.style.color = '#ff1493';
        });
    }
    
    // Efecto de click en los elementos
    const cornerElements = document.querySelectorAll('.diamond-icon, .bow-icon, .rubi-text');
    cornerElements.forEach(element => {
        element.addEventListener('click', function() {
            // Crear efecto de explosión de partículas
            createCornerParticles(this);
            
            // Efecto de pulso
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 100);
        });
    });
});

// Función para crear partículas en la esquina
function createCornerParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = Math.random() > 0.5 ? '✨' : '💫';
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.fontSize = '15px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1001';
        particle.style.animation = `cornerParticleFloat ${1 + Math.random()}s ease-out forwards`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Agregar estilos para las partículas de la esquina
const cornerStyle = document.createElement('style');
cornerStyle.textContent = `
    @keyframes cornerParticleFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 150 - 75}px, ${Math.random() * 150 - 75}px) scale(0.3) rotate(360deg);
        }
    }
`;
document.head.appendChild(cornerStyle);

// Función para compartir la página
function sharePage() {
    const url = window.location.href;
    const title = 'Papelería RUBI - Menú de Productos';
    const text = '¡Mira este increíble menú de productos de papelería con animaciones mágicas!';
    
    // Verificar si el navegador soporta la Web Share API
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        }).then(() => {
            console.log('Contenido compartido exitosamente');
            showShareSuccess();
        }).catch((error) => {
            console.log('Error al compartir:', error);
            fallbackShare(url);
        });
    } else {
        // Fallback para navegadores que no soportan Web Share API
        fallbackShare(url);
    }
}

// Función de respaldo para compartir
function fallbackShare(url) {
    // Copiar URL al portapapeles
    navigator.clipboard.writeText(url).then(() => {
        showShareSuccess();
        console.log('URL copiada al portapapeles:', url);
    }).catch((error) => {
        console.log('Error al copiar URL:', error);
        // Mostrar modal con la URL para copiar manualmente
        showUrlModal(url);
    });
}

// Mostrar mensaje de éxito al compartir
function showShareSuccess() {
    const successMsg = document.createElement('div');
    successMsg.innerHTML = '✅ ¡Link copiado! Ya puedes compartirlo';
    successMsg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff69b4, #8e44ad);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        font-family: 'Comic Neue', cursive;
        font-weight: 700;
        font-size: 1.2rem;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: shareSuccessBounce 0.6s ease-out;
    `;
    
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
        successMsg.remove();
    }, 3000);
}

// Mostrar modal con URL para copiar manualmente
function showUrlModal(url) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        margin: 20px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    `;
    
    modalContent.innerHTML = `
        <h3 style="font-family: 'Fredoka One', cursive; color: #8e44ad; margin-bottom: 20px;">
            🔗 Compartir Papelería RUBI
        </h3>
        <p style="margin-bottom: 15px; color: #6c3483;">
            Copia este link para compartir:
        </p>
        <input type="text" value="${url}" readonly 
               style="width: 100%; padding: 10px; border: 2px solid #ff69b4; border-radius: 10px; font-size: 14px; margin-bottom: 20px;">
        <button onclick="navigator.clipboard.writeText('${url}').then(() => this.parentElement.parentElement.parentElement.remove())" 
                style="background: linear-gradient(45deg, #ff69b4, #8e44ad); color: white; border: none; padding: 12px 25px; border-radius: 25px; font-weight: 700; cursor: pointer; margin-right: 10px;">
            📋 Copiar
        </button>
        <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                style="background: #ccc; color: #333; border: none; padding: 12px 25px; border-radius: 25px; font-weight: 700; cursor: pointer;">
            ❌ Cerrar
        </button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
}

// Agregar animación para el mensaje de éxito
const shareSuccessStyle = document.createElement('style');
shareSuccessStyle.textContent = `
    @keyframes shareSuccessBounce {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3);
        }
        50% {
            transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;
document.head.appendChild(shareSuccessStyle);
