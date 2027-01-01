// Numer WhatsApp, na który trafiają zgłoszenia
const WHATSAPP = '48531863233';

// Formularze: otwierają WhatsApp z gotową wiadomością
document.querySelectorAll('form[data-title]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lines = [...new FormData(form)]
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `${k}: ${v.trim()}`);
    const text = [form.dataset.title, ...lines].join('\n');
    location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  });
});

// Brakujące zdjęcie trenera znika i widać inicjały
document.querySelectorAll('.photo img').forEach((img) => {
  const drop = () => img.remove();
  if (img.complete && !img.naturalWidth) drop();
  else img.addEventListener('error', drop);
});

// Pasek cookies: pokazuje się do pierwszego kliknięcia
const bar = document.getElementById('cookies');
let seen = false;
try { seen = localStorage.getItem('cookies-info') === '1'; } catch (e) {}
bar.hidden = seen;
bar.querySelector('button').addEventListener('click', () => {
  bar.hidden = true;
  try { localStorage.setItem('cookies-info', '1'); } catch (e) {}
});

// Film: przycisk uruchamia odtwarzanie i włącza zwykłe sterowanie (dźwięk, pełny ekran)
const film = document.querySelector('.film');
film.querySelector('button').addEventListener('click', (e) => {
  const video = film.querySelector('video');
  e.currentTarget.hidden = true;
  video.controls = true;
  video.focus();
  video.play().catch(() => {});
});

// Galeria: strzałki przechodzą do sąsiedniego zdjęcia, z końca wracają na początek
const track = document.querySelector('.track');
document.querySelectorAll('.arrows button').forEach((b) => {
  b.addEventListener('click', () => {
    const max = track.scrollWidth - track.clientWidth;
    const now = track.scrollLeft;
    const stops = [...track.children].map((i) => Math.min(i.offsetLeft - track.children[0].offsetLeft, max));
    const to = b.dataset.dir === '1'
      ? stops.find((x) => x > now + 4) ?? 0
      : stops.filter((x) => x < now - 4).pop() ?? max;
    track.scrollTo({ left: to, behavior: 'smooth' });
  });
});
