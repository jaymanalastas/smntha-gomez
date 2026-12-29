// Full-screen photo viewer
const shots = [...document.querySelectorAll('figure button')];
const view = document.querySelector('dialog');
const big = view.querySelector('img');
const note = view.querySelector('p');
let at = 0;

function show(i) {
  at = (i + shots.length) % shots.length;
  const img = shots[at].querySelector('img');
  big.src = img.getAttribute('src');
  big.alt = img.alt;
  note.textContent = [...shots[at].closest('figure').querySelector('figcaption').childNodes]
    .map(n => n.textContent.trim()).filter(Boolean).join('. ');
}

shots.forEach((b, i) => b.addEventListener('click', () => { show(i); view.showModal(); }));
view.querySelector('#prev').addEventListener('click', () => show(at - 1));
view.querySelector('#next').addEventListener('click', () => show(at + 1));
view.querySelector('#close').addEventListener('click', () => view.close());
view.addEventListener('close', () => shots[at].focus());
view.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});
