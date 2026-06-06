document.addEventListener('DOMContentLoaded', () => {

  /* === THEME TOGGLER === */
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Check for saved theme preference; default to dark theme
  const savedTheme = localStorage.getItem('theme') || 'dark-theme';
  if (savedTheme === 'light-theme') {
    document.body.classList.add('light-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const activeTheme = document.body.classList.contains('light-theme') ? 'light-theme' : 'dark-theme';
    localStorage.setItem('theme', activeTheme);
  });

  /* === MOBILE NAVIGATION MENU === */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Rotate/Morph close icon transition
    mobileToggle.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileToggle.classList.remove('open');
    });
  });

  /* === HERO TYPING ANIMATION === */
  const typingElement = document.getElementById('typing-text');
  const words = ['in ASP.NET Core', 'in Angular', 'in SQL Server', 'in Secure Web APIs'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Remove character
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      // Add character
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Normal typing speed
    }

    // Handlers for switching states
    if (!isDeleting && charIndex === currentWord.length) {
      // Stop and pause before deleting
      typingSpeed = 1800; 
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Move to next word
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 400; // Delay before starting new word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  // Start typing animation
  typeEffect();

  /* === SCROLL REVEAL & INTERACTIVE ELEMENTS === */
  // Select all elements to be revealed
  const revealElements = [
    document.getElementById('about-title'),
    document.getElementById('about-text-content'),
    document.getElementById('about-stats-content'),
    document.getElementById('skills-title'),
    document.getElementById('skills-col-languages'),
    document.getElementById('skills-col-databases'),
    document.getElementById('skills-col-api'),
    document.getElementById('experience-title'),
    document.getElementById('exp-ember'),
    document.getElementById('projects-title'),
    ...document.querySelectorAll('.project-card'),
    document.getElementById('education-title'),
    document.getElementById('edu-col'),
    document.getElementById('cert-col'),
    document.getElementById('contact-title'),
    document.getElementById('contact-card')
  ].filter(el => el !== null); // Filter out any null elements just in case

  // Configure Intersection Observer
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        
        // Custom animation for skill bars when they become visible
        if (entry.target.classList.contains('skills-column')) {
          const skillBars = entry.target.querySelectorAll('.skill-bar-inner');
          skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth;
          });
        }
        
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, {
    threshold: 0.1, // Trigger when 10% of element is in view
    rootMargin: '0px 0px -50px 0px' // Offset to trigger slightly before coming into center view
  });

  // Observe each reveal element
  revealElements.forEach(el => revealObserver.observe(el));

  /* === SCROLL PROGRESS & ACTIVE LINK HIGHLIGHT === */
  const sections = document.querySelectorAll('section');
  const scrollProgress = document.getElementById('scroll-progress');
  
  window.addEventListener('scroll', () => {
    // 1. Scroll Progress Bar
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const progress = (window.scrollY / totalScroll) * 100;
      scrollProgress.style.width = `${progress}%`;
    }

    // 2. Active Link Highlight
    let currentActive = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= (sectionTop - 250)) {
        currentActive = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  });

  /* === PROJECT DETAIL MODALS === */
  const overlay = document.getElementById('modal-overlay');
  const projectCards = {
    'project-rbi': document.getElementById('modal-rbi'),
    'project-axis': document.getElementById('modal-axis'),
    'project-blo': document.getElementById('modal-blo')
  };

  // Open modals
  Object.keys(projectCards).forEach(cardId => {
    const card = document.getElementById(cardId);
    const modal = projectCards[cardId];
    if (card && modal) {
      card.addEventListener('click', () => {
        overlay.classList.add('active');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
      });
    }
  });

  // Close function
  function closeAllModals() {
    overlay.classList.remove('active');
    Object.values(projectCards).forEach(modal => {
      if (modal) modal.classList.remove('active');
    });
    document.body.style.overflow = ''; // Restore background scrolling
  }

  // Bind close events
  overlay.addEventListener('click', closeAllModals);
  
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

});
