// Adres, na który trafiają zgłoszenia i wiadomości
const EMAIL = 'treningi@pftraining.pl';

// Formularze: otwierają pocztę z gotową wiadomością
document.querySelectorAll('form[data-title]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = [...new FormData(form)]
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `${k}: ${v.trim()}`)
      .join('\r\n');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.dataset.title)}&body=${encodeURIComponent(text)}`;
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
