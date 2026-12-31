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

// Brakujące zdjęcia znikają: trener ma wtedy inicjały, a pusta galeria się chowa
const gallery = document.getElementById('galeria');
const track = gallery.querySelector('.track');
document.querySelectorAll('.photo img, .track img').forEach((img) => {
  const drop = () => {
    img.remove();
    if (!track.querySelector('img')) gallery.hidden = true;
  };
  if (img.complete && !img.naturalWidth) drop();
  else img.addEventListener('error', drop);
});

gallery.querySelectorAll('button').forEach((b) => {
  b.addEventListener('click', () => {
    const img = track.querySelector('img');
    if (img) track.scrollBy({ left: b.dataset.dir * (img.offsetWidth + 14), behavior: 'smooth' });
  });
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
