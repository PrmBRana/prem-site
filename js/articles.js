/**
 * Technical Notes Renderer — Prem Bahadur Rana
 * Static list and modal reader (no animations).
 * Edit `articles-data.js` to add, update, or remove notes.
 */

(function () {
  'use strict';

  function getArticlesList() {
    if (window.ARTICLES_DATABASE && Array.isArray(window.ARTICLES_DATABASE)) {
      return window.ARTICLES_DATABASE;
    }
    return [];
  }

  function renderArticles() {
    const container = document.getElementById('articles-container');
    if (!container) return;

    const articles = getArticlesList();
    container.innerHTML = '';

    if (articles.length === 0) {
      container.innerHTML = '<p>No technical notes published yet.</p>';
      return;
    }

    articles.forEach((article) => {
      const item = document.createElement('article');
      item.className = 'note-item';

      item.innerHTML = `
        <div class="note-meta">${article.category} &middot; ${article.date} &middot; ${article.readTime}</div>
        <h3 class="note-title">${article.title}</h3>
        <p class="note-excerpt">${article.excerpt}</p>
        <button type="button" class="note-read-link">Read note</button>
      `;

      const readBtn = item.querySelector('.note-read-link');
      if (readBtn) {
        readBtn.addEventListener('click', () => openArticleReader(article.id));
      }

      container.appendChild(item);
    });
  }

  const readerModal = document.getElementById('article-reader-modal');
  const readerTitle = document.getElementById('article-reader-title');
  const readerMeta = document.getElementById('article-reader-meta');
  const readerBody = document.getElementById('article-reader-body');
  const readerClose = document.getElementById('article-reader-close');

  function openArticleReader(articleId) {
    const articles = getArticlesList();
    const article = articles.find((a) => a.id === articleId);
    if (!article || !readerModal) return;

    readerTitle.textContent = article.title;
    readerMeta.textContent = `${article.category} · ${article.date} · ${article.readTime}`;
    readerBody.innerHTML = article.content;

    readerModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeArticleReader() {
    if (!readerModal) return;
    readerModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (readerClose) readerClose.addEventListener('click', closeArticleReader);
  if (readerModal) {
    readerModal.addEventListener('click', (e) => {
      if (e.target === readerModal) closeArticleReader();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && readerModal && readerModal.classList.contains('open')) {
      closeArticleReader();
    }
  });

  window.openArticleReader = openArticleReader;
  window.renderArticles = renderArticles;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderArticles);
  } else {
    renderArticles();
  }
})();
