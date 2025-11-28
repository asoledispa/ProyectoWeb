// Esperamos a que todo el HTML cargue antes de ejecutar
document.addEventListener('DOMContentLoaded', () => {

    //Buscador expandible
    const searchBtn = document.querySelector('.search-bar button');
    const searchContainer = document.querySelector('.search-bar');
    const searchInput = document.querySelector('.search-bar input');

    searchBtn.addEventListener('click', (e) => {
        // Si el input está cerrado, prevenimos que el botón envíe el formulario
        if (!searchContainer.classList.contains('active')) {
            e.preventDefault(); // Evita que recargue la página
            searchContainer.classList.add('active');
            searchInput.focus(); // Pone el cursor para escribir automáticamente
        } 
        // Si ya está abierto y vacío, lo cerramos
        else if (searchInput.value.trim() === '') {
            e.preventDefault();
            searchContainer.classList.remove('active');
        }
        // Si está abierto y tiene texto, dejamos que envíe el formulario (comportamiento normal)
    });

   //Cargamos el archivo de audio
    const audioClick = new Audio('sonidos/click.mp3');
    audioClick.volume = 0.4; // Ajusta el volumen (0.1 a 1.0)

    // Seleccionamos todo lo que se puede cliquear (Enlaces y Botones)
    const clickables = document.querySelectorAll('a, button');

    // Le asignamos el sonido a cada uno
    clickables.forEach(elemento => {
        elemento.addEventListener('click', () => {
            // Reiniciamos el audio a 0 para que si haces clicks rápidos, suenen todos
            audioClick.currentTime = 0; 
            audioClick.play();
        });
    });

    //Seccion Sonidos 

    //Cargamos el archivo
    const audioHover = new Audio('sonidos/hover.mp3');
    
    // Audio bajo, para no molestar
    audioHover.volume = 0.2; 

    // Seleccionamos solo las tarjetas
    const cards = document.querySelectorAll('.review-card');

    // Asignamos el evento
    cards.forEach(card => {
        // Usamos 'mouseenter' que se activa una vez al entrar en el área
        card.addEventListener('mouseenter', () => {
            audioHover.currentTime = 0; // Reinicia el audio para que suene inmediato
            
            // El .catch evita errores si el usuario aún no ha interactuado con la página
            audioHover.play().catch(error => {
                
            });
        });
    });

    if (searchInput) {
        
        const sfxType = new Audio('sonidos/tecla.mp3');
        sfxType.volume = 0.5;

        searchInput.addEventListener('keydown', () => {
            // Variación aleatoria de velocidad para que suene realista
            sfxType.playbackRate = 0.9 + Math.random() * 0.4;
            
            // Reinicia el audio para permitir escritura rápida
            sfxType.currentTime = 0;
            sfxType.play();
        });
    } else {
        console.warn("No se encontró 'searchInput'. Revisa que la variable esté declarada al inicio del archivo.");
    }

});