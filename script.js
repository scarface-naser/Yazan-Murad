document.addEventListener('DOMContentLoaded', () => {

  // --- PARTICLE BACKGROUND ---
  const bg = document.getElementById('bg-particles');
  for (let i = 0; i < 20; i++) {
    let particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    bg.appendChild(particle);
  }

  // --- FETCH DATA ---
  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      loadResults(data.results);
      loadServices(data.services);
    })
    .catch(error => console.error('Error loading data:', error));

  function loadResults(results) {
    const grid = document.getElementById('results-grid');
    if (!grid) return;

    results.forEach(result => {
      const card = document.createElement('div');
      card.className = 'result-card';

      // Support for multiple "after" images
      const afterImages = Array.isArray(result.after) ? result.after : [result.after];

      card.onclick = (e) => {
        // Only trigger navigation if not clicking on nav buttons (if added later)
        window.location.href = `result-details.html?id=${result.id}`;
      };

      card.innerHTML = `
                <div class="result-images">
                    <div class="result-img-box">
                        <img src="${result.before}" alt="Before">
                        <span class="result-label">Before</span>
                    </div>
                    <div class="result-img-box result-after-slider">
                        <div class="after-slides">
                            ${afterImages.map((img, index) => `
                                <img src="${img}" alt="After ${index + 1}" class="after-slide ${index === 0 ? 'active' : ''}">
                            `).join('')}
                        </div>
                        <span class="result-label" style="background: var(--neon-blue); color:#000;">After</span>
                    </div>
                </div>
                <div class="result-info">
                    <h3>${result.name}</h3>
                    <p>${result.shortDescription}</p>
                    <button class="read-more-btn">Read Transformation</button>
                </div>
            `;
      grid.appendChild(card);
    });

    // Initialize the sliders for results
    initResultSliders();
  }

  function initResultSliders() {
    const sliders = document.querySelectorAll('.result-after-slider');

    sliders.forEach(slider => {
      const slides = slider.querySelectorAll('.after-slide');
      if (slides.length <= 1) return; // No need to slide if only one image

      let currentIndex = 0;
      setInterval(() => {
        slides[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add('active');
      }, 3000); // Change image every 3 seconds
    });
  }

  function loadServices(services) {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    services.forEach(service => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.onclick = () => openModal(service);

      card.innerHTML = `
                <i class="${service.icon} service-icon"></i>
                <h3>${service.title}</h3>
                <p>${service.shortDescription}</p>
            `;
      grid.appendChild(card);
    });
  }

  // --- MODAL LOGIC ---
  const modal = document.getElementById('service-modal');
  const closeBtn = document.querySelector('.close-modal');

  function openModal(service) {
    document.getElementById('modal-title').innerText = service.title;
    document.getElementById('modal-desc').innerText = service.fullDescription;
    modal.classList.add('active');
  }

  if (closeBtn) {
    closeBtn.onclick = () => {
      modal.classList.remove('active');
    };
  }

  window.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  };

  // --- HERO SLIDER ---
  function initSlider() {
    const sliderWrapper = document.getElementById('hero-slider');
    if (!sliderWrapper) {
      console.error('Slider wrapper not found!');
      return;
    }

    const slides = sliderWrapper.querySelectorAll('.slide');

    if (slides.length > 0) {
      let currentSlide = 0;

      // Force first slide active just in case CSS didn't catch it
      slides.forEach((s, index) => {
        if (index === 0) s.classList.add('active');
        else s.classList.remove('active');
      });

      setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
      }, 3000);
    }
  }

  // Initialize slider
  initSlider();

  // --- SMOOTH SCROLL NAV ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // --- MOBILE MENU TOGGLE ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mainNav.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (mainNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking a link
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mainNav.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  // --- ANIMATION ON SCROLL ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  // Add visible class styling if needed, or rely on CSS animations
  // For now, let's just make sure sections fade in if they have a specific class. 
  // In style.css I didn't add a universal fade-in class, avoiding complex JS interactions for now to keep it vanilla and clean.
});
