const deck = document.querySelector('.deck');
const audio = document.querySelector('audio');
const play = document.querySelector('.play');
const seek = document.querySelector('input[type=range]');
const time = document.querySelector('time');
const error = document.querySelector('[role=alert]');

document.querySelectorAll('[data-style]').forEach(button => {
  button.addEventListener('click', () => {
    deck.dataset.mode = button.dataset.style;
    document.querySelectorAll('[data-style]').forEach(option => {
      option.setAttribute('aria-pressed', String(option === button));
    });
  });
});

function update() {
  const active = !audio.paused && !audio.ended;
  deck.classList.toggle('playing', active);
  play.setAttribute('aria-label', active ? play.dataset.pause : play.dataset.play);
  play.classList.toggle('playing', active);
  const duration = audio.duration || 26;
  seek.max = duration;
  seek.value = audio.currentTime;
  seek.style.setProperty('--position', audio.currentTime / duration * 100 + '%');
  time.textContent = '0:' + String(Math.floor(audio.currentTime)).padStart(2, '0');
}
play.addEventListener('click', async () => {
  if (!audio.paused) {
    audio.pause();
    return;
  }
  error.hidden = true;
  try {
    await audio.play();
  } catch (e) {
    if (e.name !== 'AbortError') error.hidden = false;
  }
});
seek.addEventListener('input', () => {
  audio.currentTime = Number(seek.value);
  update();
});
for (const name of ['loadedmetadata', 'timeupdate', 'playing', 'pause', 'ended']) {
  audio.addEventListener(name, update);
}
update();
