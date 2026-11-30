window.addEventListener("scroll", function() {
    let header = document.querySelector("header");

    // Si el usuario hace scroll hacia abajo, mueve el header hacia la izquierda
    if (window.scrollY > 50) {
        header.style.transform = "translateX(-3000px)";
        header.style.transition = "transform 0.3s ease-in-out";
    } else {
        header.style.transform = "translateX(0)";
    }
});
