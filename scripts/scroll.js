window.addEventListener("scroll", function () {
  const topButton = document.getElementById("back-to-top");
  if (!topButton) return;
  topButton.style.opacity = window.scrollY > 300 ? "1" : "0";
});
