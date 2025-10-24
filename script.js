document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('leadForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const text = `Hola! Soy ${d.get('name')}. Negocio: ${d.get('business')}. Correo: ${d.get('email')}. Mensaje: ${d.get('message')}`;
  window.open(`https://wa.me/5492236021542?text=${encodeURIComponent(text)}`,'_blank');
});