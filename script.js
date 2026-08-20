document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('theme-toggle');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');

      if (document.body.classList.contains('light-mode')) {
        themeBtn.textContent = '🌙 Dark Mode';
      } else {
        themeBtn.textContent = '☀️ Light Mode';
      }
    });
  } else {
    console.error("Button with ID 'theme-toggle' was not found!");
  }
});