// Inicializar AOS
AOS.init({
  offset: 100,
  duration: 800,
});

console.log("JS cargado correctamente 🚀");

// Navbar hamburguesa
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
  } else {
    console.warn("No se encontró el menú o el botón del menú en el DOM.");
  }
});

