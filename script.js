/* ============================================
   MAINTOR LANDING PAGE — INTERACTIVE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Sticky Navigation & Section Nav ──────
  const navbar = document.getElementById('navbar');
  const sectionNav = document.getElementById('sectionNav');
  const sections = document.querySelectorAll('section[id]');
  const sectionNavLinks = sectionNav ? sectionNav.querySelectorAll('a') : [];
  let lastScroll = 0;

  function handleScroll() {
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;

    // Navbar scroll state
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Show/hide floating section nav after hero
    if (sectionNav) {
      if (scrollY > heroHeight * 0.8) {
        sectionNav.classList.add('visible');
      } else {
        sectionNav.classList.remove('visible');
      }
    }

    // Highlight active section in section nav
    let activeSection = 'hero';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        activeSection = section.id;
      }
    });

    sectionNavLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === activeSection);
    });

    // Also highlight main nav links
    const mainNavLinks = document.querySelectorAll('.navbar-links a');
    mainNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        link.classList.toggle('active', href.slice(1) === activeSection);
      }
    });

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial call


  // ── Mobile Menu ──────────────────────────
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
  }

  window.closeMobileMenu = function () {
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  };


  // ── Learn/Build/Plan Carousel ────────────
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselDots = document.getElementById('carouselDots');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');

  if (carouselTrack) {
    let currentSlide = 0;
    const totalSlides = carouselTrack.children.length;
    let autoPlayInterval;

    function goToSlide(index) {
      currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      // Update dots
      if (carouselDots) {
        const dots = carouselDots.querySelectorAll('.carousel-dot');
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === currentSlide);
        });
      }
    }

    if (carouselPrev) {
      carouselPrev.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetAutoPlay();
      });
    }

    if (carouselNext) {
      carouselNext.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        resetAutoPlay();
      });
    }

    if (carouselDots) {
      carouselDots.addEventListener('click', (e) => {
        const dot = e.target.closest('.carousel-dot');
        if (dot) {
          goToSlide(parseInt(dot.dataset.index));
          resetAutoPlay();
        }
      });
    }

    // Auto-play
    function startAutoPlay() {
      autoPlayInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 5000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }

    startAutoPlay();

    // Touch support for swipe
    let touchStartX = 0;
    let touchEndX = 0;

    carouselTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    carouselTrack.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToSlide(currentSlide + 1);
        } else {
          goToSlide(currentSlide - 1);
        }
        resetAutoPlay();
      }
    }, { passive: true });
  }


  // ── Examples Horizontal Scroll ───────────
  const examplesTrack = document.getElementById('examplesTrack');
  const examplesPrev = document.getElementById('examplesPrev');
  const examplesNext = document.getElementById('examplesNext');

  if (examplesTrack) {
    const scrollAmount = 360;

    if (examplesPrev) {
      examplesPrev.addEventListener('click', () => {
        examplesTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      });
    }

    if (examplesNext) {
      examplesNext.addEventListener('click', () => {
        examplesTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });
    }
  }


  // ── Scroll-triggered Fade-in Animations ──
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    fadeElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show everything
    fadeElements.forEach(el => el.classList.add('visible'));
  }


  // ── Newsletter Form ──────────────────────
  window.handleNewsletter = function (e) {
    e.preventDefault();
    const form = document.getElementById('newsletterForm');
    const input = form.querySelector('input[type="email"]');
    const btn = form.querySelector('button');
    const originalText = btn.textContent;

    // Animate success
    btn.textContent = '✓ Subscribed!';
    btn.style.background = '#22c55e';
    btn.style.color = '#fff';
    input.value = '';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 2500);
  };


  // ── Video Placeholder Click ──────────────
  const videoPlaceholder = document.getElementById('videoPlaceholder');
  if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', () => {
      const videoCard = videoPlaceholder.closest('.video-card');
      videoCard.innerHTML = `
        <iframe 
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
          title="Maintor Introduction Video" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen
        ></iframe>
      `;
    });

    videoPlaceholder.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        videoPlaceholder.click();
      }
    });
  }


  // ── Smooth Scroll for Anchor Links ───────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ── Keyboard Navigation Enhancements ─────
  // Arrow keys for carousel
  document.addEventListener('keydown', (e) => {
    // Only when carousel is in view
    const carouselSection = document.getElementById('carousel');
    if (carouselSection) {
      const rect = carouselSection.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        if (e.key === 'ArrowLeft' && carouselPrev) carouselPrev.click();
        if (e.key === 'ArrowRight' && carouselNext) carouselNext.click();
      }
    }
  });

});
