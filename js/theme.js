// Light/dark theme, shared by every page. Loaded in <head> (not deferred) so
// the theme is set on <html> before first paint, with no light flash for
// dark-mode users.
document.documentElement.setAttribute('data-theme', getPreferredTheme());

document.addEventListener('DOMContentLoaded', () => {
  updateToggleState();

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
});

// Saved choice first, then the system preference
function getPreferredTheme() {
  const savedTheme = readSavedTheme();
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// localStorage can throw (blocked site data, some privacy modes)
function readSavedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage unavailable: the theme still applies to this page view
  }
}

// Toggle between light and dark theme
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';

  document.documentElement.setAttribute('data-theme', newTheme);
  saveTheme(newTheme);
  updateToggleState();
}

// Expose the current theme to assistive technology
function updateToggleState() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  }
}
