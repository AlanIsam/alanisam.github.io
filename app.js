// Pause control for the ticker (WCAG 2.2.2: motion over 5s needs one).
const tickerBar = document.querySelector('.cn-ticker-bar');
const tickerToggle = document.querySelector('.cn-ticker-toggle');
tickerToggle.addEventListener('click', () => {
  const paused = tickerBar.classList.toggle('is-paused');
  tickerToggle.textContent = paused ? 'PLAY' : 'PAUSE';
  tickerToggle.setAttribute('aria-label', paused ? 'Play ticker' : 'Pause ticker');
});

// The static text in #element stays when motion is reduced or typed.js fails to load.
if (window.Typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new Typed('#element', {
    strings: [
      'I build <b>full-stack apps</b>.',
      'I build <b>2D games</b>.',
      "Hi, I'm <b>Alan Isam</b>",
    ],
    typeSpeed: 45,
    backSpeed: 25,
    backDelay: 1400,
    // Ends on the intro instead of looping, then drops the blinking cursor.
    onComplete: (self) => self.cursor && self.cursor.remove(),
  });
}
