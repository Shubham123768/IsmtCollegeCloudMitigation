// Basic JavaScript template

window.addEventListener('DOMContentLoaded', function () {
  const demoButton = document.getElementById('demoButton');

  if (demoButton) {
    demoButton.addEventListener('click', function () {
      alert('Hello! Your JavaScript is working.');
    });
  }
});
