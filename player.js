const deck = document.querySelector('.deck');

document.querySelectorAll('[data-style]').forEach(button => {
  button.addEventListener('click', () => {
    deck.dataset.mode = button.dataset.style;
    document.querySelectorAll('[data-style]').forEach(option => {
      option.setAttribute('aria-pressed', String(option === button));
    });
  });
});
