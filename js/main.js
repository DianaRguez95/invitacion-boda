document.addEventListener('DOMContentLoaded', () => {
  //Animaciones al hacer scroll (Intersection Observer)
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));

  //Control de música (zelda_lullaby.mp3)
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');
  let isPlaying = false;

  const updateButtonUI = (playing) => {
    isPlaying = playing;
    if (playing) {
      musicBtn.classList.add('playing');
      musicLabel.textContent = 'Pausar';
    } else {
      musicBtn.classList.remove('playing');
      musicLabel.textContent = 'Música';
    }
  };

  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) {
      audio.pause();
      updateButtonUI(false);
    } else {
      audio.play().then(() => updateButtonUI(true)).catch(() => {});
    }
  });

  //Intentar iniciar música suavemente en la primera interacción del invitado
  const startOnFirstInteraction = () => {
    if (!isPlaying) {
      audio
        .play()
        .then(() => {
          updateButtonUI(true);
          document.removeEventListener('click', startOnFirstInteraction);
          document.removeEventListener('touchstart', startOnFirstInteraction);
        })
        .catch(() => {});
    }
  };

  document.addEventListener('click', startOnFirstInteraction);
  document.addEventListener('touchstart', startOnFirstInteraction);
});