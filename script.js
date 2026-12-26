
// n8luvsu — website interactions

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');

    menuToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Project category filters
const filterButtons = document.querySelectorAll('.filter-button');
const projectRows = document.querySelectorAll('.project-row');

function applyFilter(filter) {
  projectRows.forEach((row) => {
    row.hidden =
      filter !== 'all' &&
      row.dataset.category !== filter;
  });

  filterButtons.forEach((button) => {
    button.classList.toggle(
      'active',
      button.dataset.filter === filter
    );
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    applyFilter(button.dataset.filter);
  });
});

// Explore cards link to matching project categories
document.querySelectorAll('.feature-card[data-filter]').forEach((card) => {
  card.addEventListener('click', () => {
    applyFilter(card.dataset.filter);
  });
});

// Automatic copyright year
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}
