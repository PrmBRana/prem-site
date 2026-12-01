/**
 * Prem Bahadur Rana — Academic Portfolio
 * Static lightbox modal controller (no animations)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const modalBackdrop = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalTitle = document.getElementById('lightbox-title');
  const modalFile = document.getElementById('lightbox-file');
  const modalDesc = document.getElementById('lightbox-desc');
  const modalCloseBtn = document.getElementById('lightbox-close');

  window.openLightbox = function (src, title, description, fileName) {
    if (!modalBackdrop || !modalImg) return;
    modalImg.src = src;
    modalImg.alt = title || 'Laboratory photo';
    if (modalTitle) modalTitle.textContent = title || 'Visual Documentation';
    if (modalFile) modalFile.textContent = fileName ? `File: ${fileName}` : '';
    if (modalDesc) modalDesc.textContent = description || '';
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeLightbox() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeLightbox);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
