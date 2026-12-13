const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav');menu?.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const profiles = [...document.querySelectorAll('.hero-profile')];
const people = [...document.querySelectorAll('[data-person]')];
for (const button of people) button.addEventListener('click', () => {
  for (const other of people) {
    other.classList.toggle('active', other === button);
    other.setAttribute('aria-pressed', String(other === button));
  }
  for (const profile of profiles) profile.hidden = profile.id !== button.getAttribute('aria-controls');
});
const filters = [...document.querySelectorAll('[data-filter]')];
const items = [...document.querySelectorAll('.gallery-item')];
const galleryCount = document.querySelector('.gallery-count');
const dialog = document.querySelector('#lightbox');
let activeIndex = 0;
const shownItems = () => items.filter(item => !item.hidden);
function renderImage() {
  const available = shownItems();
  const item = available[activeIndex];
  const source = item?.querySelector('img');
  if (!source || !dialog) return;
  const image = dialog.querySelector('img');
  image.src = source.currentSrc || source.src;
  image.alt = source.alt;
  dialog.querySelector('p').textContent = item.dataset.caption;
  dialog.querySelector('.lightbox-count').textContent = (activeIndex + 1) + ' / ' + available.length;
}
function step(amount) {
  const size = shownItems().length;
  if (!size) return;
  activeIndex = (activeIndex + amount + size) % size;
  renderImage();
}
for (const button of filters) button.addEventListener('click', () => {
  for (const other of filters) {
    other.classList.toggle('active', other === button);
    other.setAttribute('aria-pressed', String(other === button));
  }
  for (const item of items) item.hidden = button.dataset.filter !== 'all' && (button.dataset.filter === 'characters' ? item.dataset.category !== 'characters' || item.dataset.kind !== 'model' : item.dataset.category !== button.dataset.filter && item.dataset.kind !== button.dataset.filter);
  if (galleryCount) galleryCount.textContent = shownItems().length + ' из ' + items.length;
});
for (const item of items) item.addEventListener('click', () => {
  if (!dialog) return;
  activeIndex = shownItems().indexOf(item);
  renderImage();
  dialog.showModal();
});
dialog?.querySelector('.close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
for (const button of dialog?.querySelectorAll('[data-step]') || []) button.addEventListener('click', () => step(Number(button.dataset.step)));
dialog?.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    step(e.key === 'ArrowLeft' ? -1 : 1);
  }
});
