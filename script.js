/**
 * =========================================
 * MAIN JAVASCRIPT
 * =========================================
 * This file handles:
 * 1. Sticky header style on scroll
 * 2. Mobile navigation menu (open/close)
 * 3. Smooth scrolling for in-page links
 * 4. Active navigation link on scroll
 * 5. Scroll-reveal animations
 * 6. Gallery lightbox (image preview)
 * 7. Quote form (mailto fallback)
 * 8. Footer year
 *
 * You can edit this file safely. Each section
 * is labelled so you know what it does.
 */

document.addEventListener('DOMContentLoaded', function () {

  /* -----------------------------------------
   * 1. STICKY HEADER (adds style on scroll)
   * ----------------------------------------- */
  const header = document.getElementById('site-header');

  function handleHeaderScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Run once on page load


  /* -----------------------------------------
   * 2. MOBILE NAVIGATION MENU
   * ----------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  function openNav() {
    mainNav.classList.add('open');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }

  function closeNav() {
    mainNav.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.contains('open');
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Close the mobile menu when a nav link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeNav();
    });
  });

  // Close the menu if the window is resized to desktop size
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) {
      closeNav();
    }
  });


  /* -----------------------------------------
   * 3. SMOOTH SCROLLING FOR IN-PAGE LINKS
   * -----------------------------------------
   * CSS scroll-behavior handles most scrolling,
   * but this JS version also accounts for the
   * fixed header height.
   */
  const headerOffset = 90;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');

      // Ignore empty/hash-only links
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });


  /* -----------------------------------------
   * 4. ACTIVE NAV LINK ON SCROLL
   * -----------------------------------------
   * Highlights the nav link for the section
   * currently visible on screen.
   */
  const sections = document.querySelectorAll('section[id]');

  function setActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const id = section.getAttribute('id');
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const link = document.querySelector('.nav-link[href="#' + id + '"]');

      if (!link) return;

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink);
  setActiveNavLink();


  /* -----------------------------------------
   * 5. SCROLL-REVEAL ANIMATIONS
   * -----------------------------------------
   * Elements with the "reveal" class fade/slide
   * in when they enter the viewport.
   */
  const revealElements = document.querySelectorAll('.reveal');

  // Add a small stagger delay for items in the same parent (nice effect)
  document.querySelectorAll('.services-grid, .why-grid, .gallery-grid, .testimonial-grid, .faq-list, .trust-strip-inner, .contact-cards').forEach(function (group) {
    const children = group.querySelectorAll('.reveal');
    children.forEach(function (child, index) {
      child.style.transitionDelay = (index * 0.08) + 's';
    });
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Animate once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything if IntersectionObserver is not supported
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* -----------------------------------------
   * 6. GALLERY LIGHTBOX
   * -----------------------------------------
   * Opens a larger preview when a gallery item
   * is clicked.
   */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    lightboxImage.src = src;
    lightboxImage.alt = caption || 'Gallery image';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    document.body.style.overflow = '';
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const img = item.querySelector('img');
      const caption = item.getAttribute('data-caption') || (img ? img.alt : '');
      if (img && img.src) {
        openLightbox(img.src, caption);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Close lightbox when clicking the dark background
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Close lightbox with the Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });


  /* -----------------------------------------
   * 7. QUOTE FORM (MAILTO FALLBACK)
   * -----------------------------------------
   * This form opens the visitor's email app with
   * the message pre-filled. This works without a
   * backend server.
   *
   * TO UPGRADE LATER:
   * - Use a form service like Formspree, Basin,
   *   or Netlify Forms to receive submissions
   *   directly without opening an email app.
   * - Replace the code below with a fetch() POST
   *   to your form service endpoint.
   */
  const quoteForm = document.getElementById('quote-form');
  const formNote = document.getElementById('form-note');

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form values
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const suburb = document.getElementById('suburb').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      // Basic check (the browser also checks required fields)
      if (!name || !phone || !suburb || !service) {
        formNote.textContent = 'Please fill in all required fields.';
        formNote.className = 'form-note error';
        return;
      }

      // Build the email content
      const businessEmail = 'monzxfn@gmail.com'; // <-- Replace with your real email address
      const subject = 'Quote Request from ' + name;
      const body =
        'New quote request from the website:\n\n' +
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Email: ' + (email || 'Not provided') + '\n' +
        'Suburb/Address: ' + suburb + '\n' +
        'Service needed: ' + service + '\n\n' +
        'Message:\n' + (message || 'No additional message') + '\n';

      // Open the visitor's email app
      const mailtoLink = 'mailto:' + businessEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailtoLink;

      // Show a helpful message
      formNote.textContent = 'Your email app should open with the quote request. If it doesn\'t, please call or email us directly.';
      formNote.className = 'form-note success';
    });
  }


  /* -----------------------------------------
   * 8. FOOTER YEAR
   * ----------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
