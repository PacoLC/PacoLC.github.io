  // En cuanto el DOM esté cargado, dispara el fade-in inicial
  document.addEventListener("DOMContentLoaded", () => {
    const paragraphs = document.querySelectorAll("#sobre-mi p");
    paragraphs.forEach(p => {
      // Inicialmente, añadimos la clase preload (si la tienes en el HTML)
      p.classList.add("preload");
      // Con un pequeño retardo, quítala para que se haga el fade-in
      setTimeout(() => {
          p.classList.remove("preload");
      }, 200);
    });
  });

  // Control del fade-out según el scroll
  window.addEventListener('scroll', () => {
    const sobreMiParagraphs = document.querySelectorAll('#sobre-mi p');
    const threshold = 200; // Puedes ajustar este valor para determinar cuándo aplicar el fade-out
    if (window.scrollY > threshold) {
      sobreMiParagraphs.forEach(p => p.classList.add('fade-out'));
    } else {
      sobreMiParagraphs.forEach(p => p.classList.remove('fade-out'));
    }
  });
