import confetti from 'canvas-confetti';

export function triggerMagicalConfetti() {
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;

  // Champagne gold, warm ivory, royal burgundy, celestial sapphire, emerald, and subtle lavender
  const colors = ['#dfb76c', '#c5a059', '#8b1e2d', '#1d3557', '#1b4332', '#d8b4fe', '#fef08a', '#ffffff'];

  // Initial burst from center
  confetti({
    particleCount: 80,
    spread: 100,
    origin: { y: 0.6 },
    colors: colors,
    ticks: 200,
    gravity: 0.8,
    scalar: 1.1,
    shapes: ['circle', 'square'],
  });

  const interval: ReturnType<typeof setInterval> = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 35 * (timeLeft / duration);

    // Left cannon
    confetti({
      particleCount,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: colors,
      gravity: 0.9,
      scalar: 1,
    });

    // Right cannon
    confetti({
      particleCount,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: colors,
      gravity: 0.9,
      scalar: 1,
    });
  }, 250);
}

export function triggerSingleCardSparkle(elementId?: string) {
  if (!elementId) return;
  const el = document.getElementById(elementId);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const x = (rect.left + rect.width / 2) / window.innerWidth;
  const y = (rect.top + rect.height / 2) / window.innerHeight;

  confetti({
    particleCount: 25,
    spread: 40,
    origin: { x, y },
    colors: ['#dfb76c', '#c5a059', '#fef08a', '#93c5fd', '#d8b4fe'],
    scalar: 0.8,
    gravity: 0.7,
    ticks: 120,
  });
}
