// Animação suave ao carregar
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn-cta");
  
  // Efeito de pulsação sutil
  setInterval(() => {
    btn.style.transform = "scale(1.02)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 300);
  }, 3000);

  // Contador de visualizações (opcional)
  if (localStorage.getItem("visits")) {
    let count = parseInt(localStorage.getItem("visits")) + 1;
    localStorage.setItem("visits", count);
  } else {
    localStorage.setItem("visits", 1);
  }
});