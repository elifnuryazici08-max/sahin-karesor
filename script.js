// Mobil menü
const menu = document.querySelector('.menu'), nav = document.querySelector('.top nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Kapat' : 'Menü';
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Galeri: filtre ve büyük görünüm
const grid = document.querySelector('.grid');
if (grid) {
  const chips = [...document.querySelectorAll('.chips button')], items = [...grid.children];
  const box = document.querySelector('dialog'), big = box.querySelector('img'), cap = box.querySelector('.cap');
  let shown = items, at = 0;
  const filter = id => {
    if (!chips.some(c => c.dataset.f === id)) id = 'tumu';
    chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.f === id));
    items.forEach(i => { i.hidden = id !== 'tumu' && i.dataset.k !== id; });
    shown = items.filter(i => !i.hidden);
  };
  const show = n => {
    at = (n + shown.length) % shown.length;
    const im = shown[at].querySelector('img');
    big.src = im.src;
    big.alt = im.alt;
    cap.textContent = `${im.alt}, ${at + 1} / ${shown.length}`;
  };
  chips.forEach(c => c.addEventListener('click', () => {
    filter(c.dataset.f);
    history.replaceState(null, '', '#' + c.dataset.f);
  }));
  addEventListener('hashchange', () => filter(location.hash.slice(1)));
  items.forEach(i => i.addEventListener('click', () => { show(shown.indexOf(i)); box.showModal(); }));
  box.querySelector('.prev').addEventListener('click', () => show(at - 1));
  box.querySelector('.next').addEventListener('click', () => show(at + 1));
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  filter(location.hash.slice(1));
}

// Teklif formu: ziyaretçinin e-posta programında hazır bir mesaj açar
const form = document.querySelector('form');
if (form) {
  const f = form.elements, wanted = new URLSearchParams(location.search).get('urun');
  if (wanted && [...f.urun.options].some(o => o.value === wanted)) f.urun.value = wanted;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const body = `Ad soyad: ${f.ad.value}\r\nTelefon: ${f.tel.value}\r\nÜrün: ${f.urun.value}\r\nAraç: ${f.arac.value || '-'}\r\n\r\n${f.mesaj.value}`;
    location.href = `mailto:info@sahinkaresor.com?subject=${encodeURIComponent('Teklif talebi: ' + f.urun.value)}&body=${encodeURIComponent(body)}`;
  });
}
