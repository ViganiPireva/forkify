import View from './View.js';
import icons from 'url:../../img/icons.svg';

class PaginationView extends View {
  _parentElement = document.querySelector('.pagination');

  addHandlerClick(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;

      const goToPage = +btn.dataset.goto;
      handler(goToPage);
    });
  }

  _generateMarkup() {
    const curPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage
    );

    // Page 1, and there are other pages
    if (curPage === 1 && numPages > 1) {
      return this._generateMarkupButton('next', curPage);
    }

    // Last page
    if (curPage === numPages && numPages > 1) {
      return this._generateMarkupButton('prev', curPage);
    }

    // Other page
    if (curPage < numPages) {
      return (
        this._generateMarkupButton('prev', curPage) +
        this._generateMarkupButton('next', curPage)
      );
    }

    // Page 1, and there are no other pages
    return '';
  }

  _generateMarkupButton(type, curPage) {
    const goToPage = type === 'prev' ? curPage - 1 : curPage + 1;
    const icon = type === 'prev' ? 'icon-arrow-left' : 'icon-arrow-right';
    const label = type === 'prev' ? 'Page' : 'Page';

    const arrow = `
      <svg class="search__icon">
        <use href="${icons}#${icon}"></use>
      </svg>`;
    const text = `<span>${label} ${goToPage}</span>`;

    return `
      <button data-goto="${goToPage}" class="btn--inline pagination__btn--${type}">
        ${type === 'prev' ? arrow + text : text + arrow}
      </button>
    `;
  }
}

export default new PaginationView();
