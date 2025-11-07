// Animación simple: revelar elementos .reveal al hacer scroll
document.addEventListener('DOMContentLoaded', function(){
  const revealEls = document.querySelectorAll('.reveal');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => io.observe(el));

  // Newsletter simulada
  const form = document.getElementById('newsletterForm');
  if(form){
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const email = document.getElementById('newsletterEmail').value;
      if(!email) return;
      alert('Gracias — ' + email + ' ha sido suscrito (simulado).');
      form.reset();
    });
  }
});
