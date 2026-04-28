document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('footer p');
  if (footer) {
    const year = new Date().getFullYear();
    footer.textContent = footer.textContent.replace('2025', year);
  }

  console.log('Lab 2 — client script loaded');
});
