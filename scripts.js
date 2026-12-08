// =================================================
// OPEN DESIGN TEMPLATE - JavaScript
// Generic patterns - customize freely
// All original event handlers/KT-specific code removed
// =================================================

/* 
   Template notes on original code that was removed or modified:

   1. Google Tag Manager initialization: REMOVED (was: <script async src="...">)
   2. Facebook Pixel fbq('init', '...'): REMOVED for privacy/openness
   3. LinkedIn lintrk tracking: REMOVED (was: _linkedin_partner_id, snap.licdn.com)
   4. Facebook facebook.com/tr: REMOVED (was: <img ... facebook.com/tr...>)
   5. Clarity.ms tag: REMOVED (was: clarity tag with wbknxxw2gv ID)
   6. Viggle analytics: REMOVED (was commented VG_SCRIPT construction)
   
   All tracking code removed for open-source friendliness.
   Replace with your own analytics if desired (Matomo, Plausible, etc. have open-source options).
*/

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileNavBtn = document.querySelector('.mobile-nav-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileNavBtn && navLinks) {
    mobileNavBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    });
  });
  
  // Sticky header shadow on scroll
  const header = document.querySelector('.navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
      if (header) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
      }
    } else {
      if (header) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
      }
    }
    
    lastScroll = currentScroll;
  });
  
  // Filter buttons for projects
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            // Force reflow for animation
            card.offsetHeight;
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
              if (card.parentNode) {
                card.style.display = 'none';
              }
            }, 300);
          }
        });
      });
    });
    
    // Initialize filter to show all
    if (filterBtns.length > 0) {
      filterBtns[0].classList.add('active');
    }
  }
  
  // Reveal on scroll observer
  const revealElements = document.querySelectorAll('.about-content > *, .service-card, .project-card, .testimonial-card');
  
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      revealObserver.observe(el);
    });
  }
});

// Simple form interaction for contact section
document.addEventListener('DOMContentLoaded', function() {
  // Contact form submission (basic, replace with your form handler)
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      // Prevent default for demo - replace with your form submission
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        setTimeout(() => {
          submitBtn.textContent = 'Message Sent!';
          setTimeout(() => {
            submitBtn.textContent = 'Send Message';
            this.reset();
          }, 2000);
        }, 1000);
      }
    });
  }
  
  // Scroll reveal on page load - focus on first visible section
  const focusElements = document.querySelectorAll('section[id]:not(:first-child)');
  if (focusElements.length > 0) {
    // Add subtle fade-in on load
    document.body.style.visibility = 'hidden';
    document.body.style.opacity = '0';
    
    setTimeout(() => {
      document.body.style.transition = 'opacity 1s ease, visibility 0s 1s';
      document.body.style.opacity = '1';
      document.body.style.visibility = 'visible';
    }, 100);
  }
});