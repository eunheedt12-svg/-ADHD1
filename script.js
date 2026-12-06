document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const video = document.getElementById('motionVideo');
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  const togglePlayBtn = document.getElementById('togglePlayBtn');
  const restartVideoBtn = document.getElementById('restartVideoBtn');
  const speedVideoBtn = document.getElementById('speedVideoBtn');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (heroPlayBtn && video) {
    heroPlayBtn.addEventListener('click', () => {
      setTimeout(() => {
        video.play().catch(() => {});
      }, 350);
    });
  }

  if (video && togglePlayBtn) {
    const syncPlayLabel = () => {
      togglePlayBtn.textContent = video.paused ? '재생' : '일시정지';
    };

    togglePlayBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });

    video.addEventListener('play', syncPlayLabel);
    video.addEventListener('pause', syncPlayLabel);
    video.addEventListener('ended', syncPlayLabel);
    syncPlayLabel();
  }

  if (video && restartVideoBtn) {
    restartVideoBtn.addEventListener('click', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  }

  if (video && speedVideoBtn) {
    const speeds = [1, 1.25, 1.5, 2];
    let speedIndex = 0;

    speedVideoBtn.addEventListener('click', () => {
      speedIndex = (speedIndex + 1) % speeds.length;
      const nextSpeed = speeds[speedIndex];
      video.playbackRate = nextSpeed;
      speedVideoBtn.textContent = `${nextSpeed}x`;
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
});
