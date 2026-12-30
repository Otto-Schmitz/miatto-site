const cena = document.querySelector('.capa .cena');
const brilho = document.getElementById('brilho');
const ronrom = document.getElementById('ronrom');
let fim;

// Carinho: o gato fecha os olhos e ronrona por alguns segundos.
document.getElementById('carinho').addEventListener('click', () => {
  cena.classList.add('feliz');
  ronrom.textContent = 'rrronrom…';
  clearTimeout(fim);
  fim = setTimeout(() => {
    cena.classList.remove('feliz');
    ronrom.textContent = '';
  }, 3000);
});

// O brilho dos olhos acompanha o cursor.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('pointermove', (e) => {
    const r = cena.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width * 0.42);
    const dy = e.clientY - (r.top + r.height * 0.37);
    const d = Math.hypot(dx, dy) || 1;
    brilho.setAttribute('transform', `translate(${(dx / d) * 6 - 6} ${(dy / d) * 8 + 6})`);
  }, { passive: true });
}
