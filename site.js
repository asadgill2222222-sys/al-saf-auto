const header = document.querySelector('header');
const hero = document.querySelector('.hero');
const dialog = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const floating = document.querySelector('.float');
function update() {
  const past = hero.getBoundingClientRect().bottom <= 0;
  const closing = document.querySelector('.closing .primary').getBoundingClientRect();
  header.classList.toggle('past-hero', past);
  floating.hidden = floating.inert = !past || closing.top < innerHeight && closing.bottom > 0 || dialog.open;
}
toggle.addEventListener('click', () => {
  dialog.showModal();
  toggle.setAttribute('aria-expanded','true');
  update();
});
dialog.querySelector('button').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded','false');
  toggle.focus({preventScroll:true});
  update();
});
dialog.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const items = dialog.querySelectorAll('a,button');
  const first = items[0], last = items[items.length-1];
  if (e.shiftKey && document.activeElement===first || !e.shiftKey && document.activeElement===last) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('reached',e.isIntersecting)));
document.querySelectorAll('.step').forEach(el=>observer.observe(el));
addEventListener('scroll',update,{passive:true});
addEventListener('resize',update);
update();
