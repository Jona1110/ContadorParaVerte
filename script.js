document.addEventListener('DOMContentLoaded', () => {
    // --- Configuración Global ---
    const TARGET_DATE_STRING = '2025-11-06T19:00:00-06:00'; // Jueves 6, 7 PM (UTC-6)
    const TARGET_TIME = new Date(TARGET_DATE_STRING).getTime();
    
    // Lista de frases románticas para rotación
    const ROMANTIC_PHRASES = [
        "Cada segundo sin ti se siente eterno...",
        "Ya quiero verte sonreír otra vez 💕",
        "Un día menos para volver a sentir tu abrazo.",
        "Te pienso más de lo que imaginas.",
        "Mi corazón cuenta los segundos por ti.",
        "Nuestros caminos se encuentran pronto, mi amor.",
        "Te extrañé muchísimo ❤️."
    ];

    let isFinished = false;

    // --- Elementos del DOM ---
    const body = document.body;
    const countdownElement = document.getElementById('countdown');
    const dynamicPhrase = document.getElementById('dynamic-phrase');
    const surpriseMode = document.getElementById('surprise-mode');
    const signatureSpan = document.getElementById('signature');
    const finalCard = document.getElementById('final-card');
    const toastNotification = document.getElementById('toast-notification');
    const bellSound = document.getElementById('bell-sound');
    const heartContainer = document.getElementById('heart-container');
    const countdownStatus = document.getElementById('countdown-status');

    // --- Funciones de Lógica ---

    /**
     * @brief Genera HTML para las unidades de tiempo si no existen.
     */
    function initializeCountdownDisplay() {
        const units = ['Días', 'Horas', 'Minutos', 'Segundos'];
        countdownElement.innerHTML = units.map(unit => `
            <div class="time-unit">
                <span id="${unit.toLowerCase()}-digit" class="time-digit">00</span>
                <span class="time-label">${unit}</span>
            </div>
        `).join('');
    }

    /**
     * @brief Actualiza el contador, maneja el modo sorpresa y el fin de la cuenta.
     */
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = TARGET_TIME - now;

        // Fin de la cuenta regresiva
        if (distance < 0 && !isFinished) {
            isFinished = true;
            clearInterval(countdownInterval);
            clearInterval(phraseInterval);
            countdownStatus.textContent = "¡LLEGÓ EL MOMENTO! 🎉";
            countdownElement.innerHTML = ''; // Limpiar el contador
            showFinalSurprise();
            return;
        }

        if (isFinished) return;

        // Cálculos
        const D = Math.floor(distance / (1000 * 60 * 60 * 24));
        const H = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const M = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const S = Math.floor((distance % (1000 * 60)) / 1000);

        // Actualizar el DOM
        document.getElementById('días-digit').textContent = String(D).padStart(2, '0');
        document.getElementById('horas-digit').textContent = String(H).padStart(2, '0');
        document.getElementById('minutos-digit').textContent = String(M).padStart(2, '0');
        document.getElementById('segundos-digit').textContent = String(S).padStart(2, '0');
        
        // Modo Sorpresa: Menos de 10 minutos (10 * 60 * 1000 ms)
        if (distance < 600000) {
            surpriseMode.classList.remove('hidden');
            countdownStatus.textContent = "¡Ya no falta casi nada! 😍";
        } else {
            surpriseMode.classList.add('hidden');
        }
    }

    /**
     * @brief Rota la frase romántica cada 15 segundos.
     */
    function rotatePhrase() {
        dynamicPhrase.style.opacity = 0; // Iniciar fade out
        
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * ROMANTIC_PHRASES.length);
            dynamicPhrase.textContent = ROMANTIC_PHRASES[randomIndex];
            dynamicPhrase.style.opacity = 1; // Fade in
        }, 500); // 500ms para que se complete el fade out
    }

    /**
     * @brief Habilita/deshabilita el modo noche basado en la hora actual (después de 7 PM).
     */
    function checkNightMode() {
        const currentHour = new Date().getHours();
        // Modo noche si la hora actual es 19:00 (7 PM) o posterior.
        if (currentHour >= 19 || currentHour < 7) { 
            body.classList.add('dark-mode');
        } else {
            body.classList.remove('dark-mode');
        }
    }

    /**
     * @brief Muestra la firma con efecto de máquina de escribir.
     */
    function typeSignature() {
        const text = "Con amor, Jony 💌";
        signatureSpan.textContent = '';
        signatureSpan.style.opacity = 1; // Muestra el span
        
        // Define la animación CSS de typing
        signatureSpan.style.animation = `typing 3s steps(${text.length}, end), blink-caret .75s step-end infinite`;
        signatureSpan.style.width = 'fit-content'; // Necesario para la animación
        signatureSpan.textContent = text;
    }

    /**
     * @brief Genera un corazón flotante con animación aleatoria.
     */
  /**
 * @brief Genera un corazón flotante con animación aleatoria.
 */
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Asignar una de las clases de balanceo lateral aleatoriamente
    const swayClass = `side-${Math.floor(Math.random() * 3) + 1}`;
    heart.classList.add(swayClass);

    // Tamaño y opacidad ligeramente aleatorios
    const size = Math.random() * 10 + 15; // 15px a 25px
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    
    // Posición horizontal aleatoria y opacidad sutil
    heart.style.left = `${Math.random() * 100}vw`; 
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    
    // Aplicar un retraso de inicio para que no todos suban a la vez
    const delay = Math.random() * 10;
    heart.style.animationDelay = `${delay}s`;

    // Posición inicial (abajo, fuera de pantalla)
    heart.style.bottom = `-50px`; 

    heartContainer.appendChild(heart);

    // Eliminar el corazón después de su animación más larga (20 segundos)
    setTimeout(() => {
        heart.remove();
    }, 20000); 
}


    /**
     * @brief Activa todos los efectos visuales y de sonido al llegar a cero.
     */
    function showFinalSurprise() {
        // 1. Cambio visual de fondo y confeti (simulación de confeti)
        body.classList.remove('dark-mode');
        body.classList.add('event-end');
        
        // 2. Reproducir sonido
        bellSound.play();
        
        // 3. Mostrar la carta animada
        finalCard.classList.remove('hidden');
        finalCard.classList.add('show');
        
        // 4. Mostrar notificación toast
        toastNotification.textContent = "¡Ya puedes verla! 💖";
        toastNotification.classList.remove('hidden');
        toastNotification.classList.add('show');
    }


    // --- Inicialización y Ejecución ---
    
    // 1. Inicializar la estructura del contador
    initializeCountdownDisplay();
    
    // 2. Iniciar el contador y el chequeo del modo noche
    const countdownInterval = setInterval(updateCountdown, 1000);
    checkNightMode();
    // Chequear el modo noche una vez por minuto
    setInterval(checkNightMode, 60000); 

    // 3. Iniciar el rotador de frases
    const phraseInterval = setInterval(rotatePhrase, 15000); 
    rotatePhrase(); // Llamada inicial
    
    // 4. Iniciar la animación de la firma
    typeSignature();
    
    // 5. Generar corazones flotantes cada 1-2 segundos
    setInterval(createHeart, 1500); 
    
    // Primeros 5 corazones al inicio para que se vean de inmediato
    for (let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 500); 
    }
    
    // Llamada inicial al contador
    updateCountdown(); 
});