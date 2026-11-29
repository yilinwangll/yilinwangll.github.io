// Click a .photo link to view it large; arrow keys or the side buttons move between photos.
(() => {
  const photos = [...document.querySelectorAll('a.photo')];
  if (!photos.length) return;

  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML = `
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <button type="button" class="lightbox-close" aria-label="Close">×</button>
    <button type="button" class="lightbox-nav prev" aria-label="Previous photo">‹</button>
    <button type="button" class="lightbox-nav next" aria-label="Next photo">›</button>`;
  document.body.append(box);
  if (!box.showModal) return;

  const img = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  let current = 0;

  const show = i => {
    current = (i + photos.length) % photos.length;
    const link = photos[current];
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption || '';
    caption.hidden = !link.dataset.caption;
  };

  photos.forEach((link, i) => link.addEventListener('click', e => {
    e.preventDefault();
    show(i);
    box.showModal();
  }));

  box.querySelector('.prev').addEventListener('click', e => { e.stopPropagation(); show(current - 1); });
  box.querySelector('.next').addEventListener('click', e => { e.stopPropagation(); show(current + 1); });
  box.addEventListener('click', e => { if (!e.target.closest('.lightbox-nav')) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  const single = photos.length < 2;
  box.querySelectorAll('.lightbox-nav').forEach(b => { b.hidden = single; });
})();
