function goToPage(number) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(`page${number}`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('passwordForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const entered = document.getElementById('passwordInput').value.trim();
  const error = document.getElementById('passwordError');
  if (entered === '160') {
    error.textContent = '';
    document.getElementById('passwordInput').value = '';
    goToPage(3);
  } else {
    error.textContent = 'Wrong password. Try again 💛';
  }
});

/* Memory gallery lightbox */
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
document.querySelectorAll('.collage-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.full;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLightbox();
});
