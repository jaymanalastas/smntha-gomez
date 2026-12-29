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

// Top bar: mark the current section and take on its color
const bar = document.querySelector('#bar');
const links = [...bar.querySelectorAll('nav a, .contact')];
const zones = [
  ['#top', '--blush'], ['#work', '--bone'], ['#daylight', '--day'], ['#paint', '--sand'],
  ['.dusk', '--char'], ['#night', '--char'], ['#talea', '--bone'], ['#contact', '--char'],
].map(([sel, color]) => ({ el: document.querySelector(sel), color }));
let queued = false;

function track() {
  queued = false;
  const past = y => zones.filter(z => z.el.getBoundingClientRect().top <= y).pop() || zones[0];
  const behind = past(-innerHeight * .25);
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const here = atEnd ? zones.at(-1) : past(innerHeight * .4);
  bar.style.setProperty('--bar', `var(${behind.color})`);
  bar.classList.toggle('dark', behind.color === '--char');
  bar.classList.toggle('on', scrollY > 30);
  for (const a of links) {
    if (a.hash === '#' + here.el.id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(track); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
track();
