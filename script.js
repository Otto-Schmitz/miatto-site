const cena = document.querySelector('.capa .cena');
const ronrom = document.getElementById('ronrom');
let fim;

// Carinho: a foto vibra e o gato ronrona por alguns segundos.
document.getElementById('carinho').addEventListener('click', () => {
  cena.classList.add('feliz');
  ronrom.textContent = 'rrronrom…';
  clearTimeout(fim);
  fim = setTimeout(() => {
    cena.classList.remove('feliz');
    ronrom.textContent = '';
  }, 3000);
});

// Abas "Com os gatos" / "No salão" (clique e setas do teclado).
const abas = [...document.querySelectorAll('[role=tab]')];
function abrir(aba) {
  for (const a of abas) {
    const ativa = a === aba;
    a.setAttribute('aria-selected', ativa);
    a.tabIndex = ativa ? 0 : -1;
    document.getElementById(a.getAttribute('aria-controls')).hidden = !ativa;
  }
}
abas.forEach((a, i) => {
  a.addEventListener('click', () => abrir(a));
  a.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const outra = abas[(i + 1) % abas.length];
    abrir(outra);
    outra.focus();
  });
});

// Horários em minutos, de domingo (0) a sábado (6). CONFIRMAR COM O CAFÉ.
const util = [450, 1110]; // 7h30 às 18h30
const HORAS = [[900, 1110], null, util, util, util, util, util];
const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const hora = (m) => `${Math.floor(m / 60)}h${m % 60 || ''}`;

function atualizar() {
  // Sempre no fuso do café (UTC-3), não no de quem visita o site.
  const agora = new Date(Date.now() - 3 * 3600e3);
  const dia = agora.getUTCDay();
  const min = agora.getUTCHours() * 60 + agora.getUTCMinutes();
  const h = HORAS[dia];
  const aberto = Boolean(h) && min >= h[0] && min < h[1];
  let texto = 'Fechado agora';
  if (aberto) texto = `Aberto até ${hora(h[1])}`;
  else if (h && min < h[0]) texto = `Abre às ${hora(h[0])}`;
  for (const s of document.querySelectorAll('[data-status]')) {
    s.textContent = texto;
    s.classList.toggle('aberto', aberto);
    s.hidden = false;
  }
  document.querySelector('[data-dia]').textContent = `Hoje, ${DIAS[dia]}`;
  document.querySelector('[data-hoje]').textContent = h ? `${hora(h[0])} às ${hora(h[1])}` : 'Fechado';
}
atualizar();
setInterval(atualizar, 60000);
