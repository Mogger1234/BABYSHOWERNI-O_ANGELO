// Detalles de interacción y pequeños destellos decorativos.
const rsvpButton = document.getElementById('rsvpButton');
const rsvpHint = document.getElementById('rsvpHint');

rsvpButton.addEventListener('click', () => {
  const message = '¡Hola! Confirmo mi asistencia al baby shower de Mateo, el domingo 17 de enero de 2027 a las 4:00 p. m. ¡Gracias por la invitación!';
  if (navigator.share) {
    navigator.share({ title: 'Baby Shower de Mateo', text: message }).catch(() => {});
    rsvpHint.textContent = '¡Gracias por acompañarnos en este momento tan especial!';
  } else if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(message).then(() => {
      rsvpHint.textContent = '¡Mensaje de confirmación copiado! Puedes enviarlo a la familia de Mateo.';
    }).catch(() => {
      rsvpHint.textContent = '¡Gracias por acompañarnos! Contacta a la familia para confirmar.';
    });
  } else {
    rsvpHint.textContent = '¡Gracias por acompañarnos! Contacta a la familia para confirmar.';
  }
});

// Canvas ligero: partículas suaves en el fondo, sin librerías externas.
const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let particles = [];
let width = 0, height = 0, frame = 0;

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * ratio; canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({ length: Math.min(55, Math.floor(width / 22)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.7 + .5, phase: Math.random() * Math.PI * 2,
    speed: Math.random() * .35 + .08
  }));
}
function draw() {
  ctx.clearRect(0, 0, width, height);
  frame += .012;
  for (const p of particles) {
    const alpha = .18 + (Math.sin(frame * p.speed * 5 + p.phase) + 1) * .17;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(126, 171, 204, ${alpha})`; ctx.fill();
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(draw);
}
window.addEventListener('resize', resize);
resize(); draw();
