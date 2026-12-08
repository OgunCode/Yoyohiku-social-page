// Media kit: only one clip plays at a time, and clips pause when the kit closes.
(() => {
  const showcase = document.getElementById('mediaKit');
  const clips = showcase.querySelectorAll('video');
  for (const clip of clips) {
    clip.addEventListener('play', () => {
      for (const other of clips) if (other !== clip) other.pause();
    });
  }
  function pauseClips() { for (const clip of clips) clip.pause(); }
  showcase.addEventListener('close', pauseClips);
  showcase.querySelector('[data-popup="kitInquiry"]').addEventListener('click', pauseClips);
})();
