/*
 * Global utility script for MediSolve website
 * Handles common tasks like updating the current year, theme switching,
 * and search redirection.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Update the copyright year dynamically
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }






  // Theme initialization (light/dark)
  initTheme();





  // Search functionality on home and doctors pages
  const searchButton = document.getElementById('searchButton');
  const searchInput = document.getElementById('searchInput');
  if (searchButton && searchInput) {
    const handleSearch = () => {
      const query = searchInput.value.trim();
      if (query.length > 0) {
        window.location.href = `doctors.html?search=${encodeURIComponent(query)}`;
      }
    };
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSearch();
    });
  }
});

function initTheme() {
  const root = document.documentElement;

  const storedTheme = localStorage.getItem('theme'); // 'light' | 'dark' | null
  const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = storedTheme ? storedTheme : systemPrefersDark ? 'dark' : 'light';

  root.dataset.theme = theme;

  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  const updateToggleUI = () => {
    const current = root.dataset.theme;
    if (current === 'dark') {
      toggle.textContent = '☀️';
      toggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
      toggle.textContent = '🌙';
      toggle.setAttribute('aria-label', 'Switch to dark mode');
    }
  };

  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    updateToggleUI();
  });

  updateToggleUI();
}


// Utility to get query parameters from URL
function getQueryParams() {
  const params = {};
  const search = window.location.search.substring(1);
  if (search) {
    search.split('&').forEach((part) => {
      const [key, value] = part.split('=');
      params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    });
  }
  return params;
}

