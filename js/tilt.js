// Refined 3D Tilt Hover Animation for Cards & Studio Frames
document.addEventListener('DOMContentLoaded', () => {
  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = document.querySelectorAll('.tilt-surface, .bento-card, .glass-panel, .glass-card');

  cards.forEach(card => {
    if (card.id === 'search-results' || card.closest('#article-modal')) return;

    card.style.transformStyle = 'preserve-3d';

    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((centerY - y) / centerY) * 5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transition = 'transform 0.12s ease-out, box-shadow 0.2s ease-out';
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.boxShadow = '0 24px 55px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.14)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.55s ease-out';
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
});
