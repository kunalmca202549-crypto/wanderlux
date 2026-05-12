/* =============================================
   WANDERLUX – TOURISM MANAGEMENT WEBSITE JS
   Full dynamic logic for all components
   ============================================= */

'use strict';

/* ============ DATA ============ */

const DESTINATIONS = [
  { id: 1, name: 'Santorini', country: 'Greece', region: 'europe', price: '$2,490', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600', tag: 'Luxury' },
  { id: 2, name: 'Bali', country: 'Indonesia', region: 'asia', price: '$1,890', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', tag: 'Cultural' },
  { id: 3, name: 'Machu Picchu', country: 'Peru', region: 'americas', price: '$2,250', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600', tag: 'Adventure' },
  { id: 4, name: 'Amalfi Coast', country: 'Italy', region: 'europe', price: '$3,100', img: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600', tag: 'Romantic' },
  { id: 5, name: 'Kyoto', country: 'Japan', region: 'asia', price: '$2,700', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600', tag: 'Cultural' },
  { id: 6, name: 'Safari Kenya', country: 'Kenya', region: 'africa', price: '$4,500', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600', tag: 'Wildlife' },
  { id: 7, name: 'Maldives', country: 'Maldives', region: 'asia', price: '$5,200', img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600', tag: 'Luxury' },
  { id: 8, name: 'Patagonia', country: 'Argentina', region: 'americas', price: '$2,950', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600', tag: 'Adventure' },
  { id: 9, name: 'Morocco', country: 'Morocco', region: 'africa', price: '$1,600', img: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600', tag: 'Cultural' },
];

const PACKAGES = {
  luxury: [
    { title: 'Maldives Serenity', dest: 'Maldives', price: '$5,200', duration: '7 Nights', desc: 'Overwater villas, private butler, and pristine lagoons. The ultimate luxury escape.', features: ['Private Villa', 'Spa Access', 'Gourmet Dining', 'Snorkeling'], badge: 'popular', badgeLabel: 'Most Popular', img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=500' },
    { title: 'Amalfi Grand Tour', dest: 'Italy', price: '$3,800', duration: '10 Nights', desc: 'Sail the Amalfi Coast aboard a private yacht with gourmet meals and guided tours.', features: ['Private Yacht', 'Wine Tasting', 'Guided Tours', 'Beach Club'], badge: 'new', badgeLabel: 'New', img: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=500' },
    { title: 'Swiss Alps Chateau', dest: 'Switzerland', price: '$6,100', duration: '5 Nights', desc: 'Nestled in a luxury mountain chateau with ski access, spa, and Michelin dining.', features: ['Ski Pass', 'Michelin Dining', 'Spa', 'Transfers'], badge: null, img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500' },
  ],
  adventure: [
    { title: 'Machu Picchu Trek', dest: 'Peru', price: '$2,250', duration: '8 Nights', desc: 'Hike the legendary Inca Trail through cloud forests to the mystical citadel.', features: ['Expert Guide', 'Camping Gear', 'All Meals', 'Porter Support'], badge: 'popular', badgeLabel: 'Most Popular', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=500' },
    { title: 'Patagonia Expedition', dest: 'Argentina/Chile', price: '$3,400', duration: '12 Nights', desc: 'Trek through the world\'s most dramatic landscapes at the end of the earth.', features: ['Base Camp', 'Equipment', 'Expert Guide', 'Transfers'], badge: 'new', badgeLabel: 'New', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500' },
    { title: 'Iceland Adventure', dest: 'Iceland', price: '$2,900', duration: '6 Nights', desc: 'Northern Lights, glacier hikes, geysers, and whale watching in the land of fire and ice.', features: ['Glacier Hike', 'Northern Lights', 'Hot Springs', 'Whale Tour'], badge: 'sale', badgeLabel: 'Sale', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500' },
  ],
  family: [
    { title: 'Bali Family Discovery', dest: 'Bali, Indonesia', price: '$2,100', duration: '9 Nights', desc: 'Kid-friendly resorts, cultural experiences, and adventures the whole family will love.', features: ['Kids Club', 'Cultural Tours', 'Pool Villa', 'Airport Transfer'], badge: 'popular', badgeLabel: 'Best Value', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500' },
    { title: 'Costa Rica Wildlife', dest: 'Costa Rica', price: '$2,800', duration: '8 Nights', desc: 'Rainforest canopy tours, wildlife spotting, and beach time for an unforgettable family trip.', features: ['Zip-lining', 'Wildlife Guide', 'Beach Resort', 'All-Inclusive'], badge: null, img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500' },
    { title: 'Japan Family Journey', dest: 'Japan', price: '$4,200', duration: '11 Nights', desc: 'From Tokyo\'s neon glow to Kyoto\'s ancient temples — a journey kids and parents will treasure.', features: ['Bullet Train', 'Cultural Workshops', 'Family Hotel', 'Guide'], badge: 'new', badgeLabel: 'New', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500' },
  ],
  honeymoon: [
    { title: 'Santorini Bliss', dest: 'Greece', price: '$3,900', duration: '7 Nights', desc: 'Caldera views, couples spa, champagne sunsets, and cave suites with private plunge pools.', features: ['Cave Suite', 'Couples Spa', 'Sunset Cruise', 'Private Chef'], badge: 'popular', badgeLabel: 'Most Romantic', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=500' },
    { title: 'Bora Bora Romance', dest: 'French Polynesia', price: '$7,200', duration: '10 Nights', desc: 'Overwater bungalows, private lagoon, coral reefs, and pure paradise for two.', features: ['Overwater Bungalow', 'Snorkeling', 'Sunset Sail', 'Breakfast in Bed'], badge: 'new', badgeLabel: 'New', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500' },
    { title: 'Amalfi Lovers Escape', dest: 'Italy', price: '$4,100', duration: '8 Nights', desc: 'Private terraces, wine tastings, candlelit dinners, and coast drives in an open-top car.', features: ['Private Terrace', 'Wine Tour', 'Convertible Car', 'Romantic Dinners'], badge: null, img: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=500' },
  ],
};

const GALLERY_IMGS = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', alt: 'Mountains' },
  { src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', alt: 'Bali' },
  { src: 'https://images.unsplash.com/photo-1473186505569-9c61870c11f9?w=800', alt: 'Desert' },
  { src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600', alt: 'Lake' },
  { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800', alt: 'Forest' },
  { src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600', alt: 'Tropical' },
  { src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800', alt: 'Coast' },
  { src: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600', alt: 'Ruins' },
  { src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800', alt: 'Safari' },
  { src: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600', alt: 'Italy' },
  { src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800', alt: 'Japan' },
  { src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600', alt: 'Maldives' },
];

const TESTIMONIALS = [
  { quote: 'Wanderlux transformed our honeymoon into something straight out of a dream. Every detail — from the candlelit dinner on the terrace to the private boat tour — was executed flawlessly.', name: 'Sophie & James Laurent', origin: 'Paris, France', stars: 5, avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100' },
  { quote: 'The Patagonia expedition was the most incredible adventure of my life. Our guide was extraordinary, the camps were immaculate, and the landscapes are simply beyond words. I\'ll be booking again.', name: 'Marcus O\'Brien', origin: 'Dublin, Ireland', stars: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100' },
  { quote: 'Travelling with three children can be chaotic, but Wanderlux made our Bali family trip feel absolutely effortless. The resort, the activities, the service — pure perfection from start to finish.', name: 'Priya & Raj Mehta', origin: 'Mumbai, India', stars: 5, avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=100' },
  { quote: 'As a solo traveller, I was nervous about the Kenya Safari. But from the airport pickup to the final sunrise game drive, I felt completely taken care of. The most meaningful trip of my 40 years.', name: 'Elena Vasquez', origin: 'Mexico City, Mexico', stars: 5, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100' },
];

const FEATURES = [
  { icon: '🌍', title: 'Global Expertise', desc: 'With presence in 94 countries, our local partners ensure authentic, insider experiences.' },
  { icon: '💎', title: 'Luxury Standards', desc: 'Every hotel, guide, and transfer is rigorously vetted to meet our five-star benchmark.' },
  { icon: '🛡️', title: 'Travel Protection', desc: 'Comprehensive travel insurance and 24/7 concierge support wherever you are in the world.' },
  { icon: '✨', title: 'Bespoke Service', desc: 'No two travellers are the same. Every itinerary is crafted uniquely for you, not off a shelf.' },
];

const SEARCH_SUGGESTIONS = ['Bali, Indonesia', 'Santorini, Greece', 'Kyoto, Japan', 'Machu Picchu, Peru', 'Maldives', 'Safari, Kenya', 'Amalfi Coast, Italy', 'Patagonia, Argentina', 'Iceland', 'Morocco', 'Bora Bora', 'Swiss Alps'];

/* ============ STATE ============ */
let currentSlide = 0;
let slideInterval;
let currentTestimonial = 0;
let galleryShown = 6;
let currentGalleryIndex = 0;
let currentFilter = 'all';
let currentTab = 'luxury';

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNavbar();
  initHeroSlider();
  initSearchSuggestions();
  renderDestinations();
  renderPackages('luxury');
  renderFeatures();
  renderGallery();
  renderTestimonials();
  initFilters();
  initTabs();
  initTestimonialNav();
  initContactForm();
  initBookingModal();
  initLightbox();
  initNewsletter();
  initBackToTop();
  initScrollReveal();
  initStatCounters();
  initMobileMenu();
});

/* ============ LOADER ============ */
function initLoader() {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2400);
}

/* ============ CURSOR ============ */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Enlarge on interactive elements
  const interactives = 'a, button, input, select, textarea, .dest-card, .pkg-card, .gallery-item';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      follower.style.transform = 'translate(-50%,-50%) scale(0.4)';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
    }
  });
}

/* ============ NAVBAR ============ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
    toggleBackTop();
  });

  document.getElementById('navBookBtn').addEventListener('click', () => openModal());

  function updateActiveLink() {
    const sections = ['home', 'destinations', 'packages', 'gallery', 'testimonials', 'contact'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.dataset.section === current);
    });
  }

  links.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(a.dataset.section);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ============ MOBILE MENU ============ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const close = document.getElementById('mobileClose');
  const links = document.querySelectorAll('.mobile-link');

  hamburger.addEventListener('click', () => menu.classList.add('open'));
  close.addEventListener('click', () => menu.classList.remove('open'));
  links.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const href = a.getAttribute('href').replace('#', '');
      const target = document.getElementById(href);
      menu.classList.remove('open');
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 300);
    });
  });
}

/* ============ HERO SLIDER ============ */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.indicator');

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5500);
  indicators.forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(parseInt(btn.dataset.slide));
      slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5500);
    });
  });

  document.getElementById('exploreBtn').addEventListener('click', () => {
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('watchBtn').addEventListener('click', () => {
    alert('🎬 Film experience coming soon! Check back for our cinematic destination showcase.');
  });
}

/* ============ SEARCH SUGGESTIONS ============ */
function initSearchSuggestions() {
  const input = document.getElementById('searchDest');
  const list = document.getElementById('searchSuggestions');
  const btn = document.getElementById('searchBtn');

  input.addEventListener('input', () => {
    const val = input.value.toLowerCase().trim();
    if (!val) { list.classList.remove('show'); return; }
    const matches = SEARCH_SUGGESTIONS.filter(s => s.toLowerCase().includes(val));
    if (matches.length === 0) { list.classList.remove('show'); return; }
    list.innerHTML = matches.map(m => `<li>${m}</li>`).join('');
    list.classList.add('show');
    list.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => {
        input.value = li.textContent;
        list.classList.remove('show');
      });
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-field')) list.classList.remove('show');
  });

  btn.addEventListener('click', () => {
    const dest = document.getElementById('searchDest').value;
    const checkin = document.getElementById('searchCheckin').value;
    const guests = document.getElementById('searchGuests').value;
    if (!dest) { input.focus(); return; }
    showToast(`🔍 Searching trips to "${dest}" for ${guests}${checkin ? ' from ' + checkin : ''}…`);
    setTimeout(() => {
      document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    }, 600);
  });
}

/* ============ DESTINATIONS ============ */
function renderDestinations(filter = 'all') {
  const grid = document.getElementById('destinationsGrid');
  const filtered = filter === 'all' ? DESTINATIONS : DESTINATIONS.filter(d => d.region === filter);
  grid.innerHTML = filtered.map(d => `
    <div class="dest-card reveal" data-region="${d.region}">
      <img src="${d.img}" alt="${d.name}" loading="lazy"/>
      <div class="dest-overlay">
        <span class="dest-tag">${d.tag}</span>
        <h3 class="dest-name">${d.name}</h3>
        <div class="dest-meta">
          <span class="dest-country">📍 ${d.country}</span>
          <span class="dest-price">From ${d.price}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Click to book
  grid.querySelectorAll('.dest-card').forEach((card, i) => {
    card.addEventListener('click', () => {
      const dest = filtered[i];
      openModal(`Book Trip to ${dest.name}`);
      document.getElementById('bfPackage').value = 'Luxury Escape';
    });
  });

  // Trigger reveal for new cards
  requestAnimationFrame(() => initScrollReveal());
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      animateGrid('destinationsGrid', () => renderDestinations(currentFilter));
    });
  });
}

/* ============ PACKAGES ============ */
function renderPackages(tab) {
  const grid = document.getElementById('packagesGrid');
  const pkgs = PACKAGES[tab] || [];
  grid.innerHTML = pkgs.map(p => `
    <div class="pkg-card reveal">
      <div class="pkg-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy"/>
        ${p.badge ? `<span class="pkg-badge badge-${p.badge}">${p.badgeLabel}</span>` : ''}
      </div>
      <div class="pkg-body">
        <h3 class="pkg-title">${p.title}</h3>
        <p class="pkg-dest">📍 ${p.dest} &nbsp;•&nbsp; 🕐 ${p.duration}</p>
        <p class="pkg-desc">${p.desc}</p>
        <div class="pkg-features">
          ${p.features.map(f => `<span class="pkg-feat">${f}</span>`).join('')}
        </div>
        <div class="pkg-footer">
          <div class="pkg-price">${p.price} <span>/ person</span></div>
          <button class="pkg-btn" data-title="${p.title}">Book Now</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.pkg-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(`Book: ${btn.dataset.title}`));
  });

  requestAnimationFrame(() => initScrollReveal());
}

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTab = btn.dataset.tab;
      animateGrid('packagesGrid', () => renderPackages(currentTab));
    });
  });
}

/* ============ FEATURES ============ */
function renderFeatures() {
  document.getElementById('featuresList').innerHTML = FEATURES.map(f => `
    <div class="feature-item reveal">
      <div class="feature-icon">${f.icon}</div>
      <div class="feature-text">
        <strong>${f.title}</strong>
        <p>${f.desc}</p>
      </div>
    </div>
  `).join('');
}

/* ============ GALLERY ============ */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const items = GALLERY_IMGS.slice(0, galleryShown);
  grid.innerHTML = items.map((img, i) => `
    <div class="gallery-item reveal" data-index="${i}">
      <img src="${img.src}" alt="${img.alt}" loading="lazy"/>
      <div class="gallery-hover">🔍</div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      currentGalleryIndex = parseInt(item.dataset.index);
      openLightbox(currentGalleryIndex);
    });
  });

  document.getElementById('loadMoreGallery').style.display =
    galleryShown >= GALLERY_IMGS.length ? 'none' : 'block';

  requestAnimationFrame(() => initScrollReveal());
}

document.getElementById('loadMoreGallery').addEventListener('click', () => {
  galleryShown = Math.min(galleryShown + 3, GALLERY_IMGS.length);
  renderGallery();
});

/* ============ TESTIMONIALS ============ */
function renderTestimonials() {
  const carousel = document.getElementById('testimonialsCarousel');
  carousel.innerHTML = `
    <div class="testimonials-track" id="testimonialsTrack">
      ${TESTIMONIALS.map(t => `
        <div class="testimonial-slide">
          <p class="t-quote">${t.quote}</p>
          <img class="t-avatar" src="${t.avatar}" alt="${t.name}"/>
          <p class="t-name">${t.name}</p>
          <p class="t-origin">${t.origin}</p>
          <p class="t-stars">${'★'.repeat(t.stars)}</p>
        </div>
      `).join('')}
    </div>
  `;
  renderDots();
  updateTestimonialPos();
}

function renderDots() {
  const dotsEl = document.getElementById('tDots');
  dotsEl.innerHTML = TESTIMONIALS.map((_, i) => `
    <button class="t-dot ${i === currentTestimonial ? 'active' : ''}" data-i="${i}"></button>
  `).join('');
  dotsEl.querySelectorAll('.t-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      currentTestimonial = parseInt(dot.dataset.i);
      updateTestimonialPos();
      renderDots();
    });
  });
}

function updateTestimonialPos() {
  const track = document.getElementById('testimonialsTrack');
  if (track) track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
}

function initTestimonialNav() {
  document.getElementById('prevTestimonial').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    updateTestimonialPos(); renderDots();
  });
  document.getElementById('nextTestimonial').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % TESTIMONIALS.length;
    updateTestimonialPos(); renderDots();
  });

  // Auto-rotate
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % TESTIMONIALS.length;
    updateTestimonialPos(); renderDots();
  }, 7000);
}

/* ============ CONTACT FORM ============ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('cfName');
    const email = document.getElementById('cfEmail');
    const msg = document.getElementById('cfMessage');
    const nameErr = document.getElementById('cfNameErr');
    const emailErr = document.getElementById('cfEmailErr');
    const msgErr = document.getElementById('cfMsgErr');

    nameErr.textContent = '';
    emailErr.textContent = '';
    msgErr.textContent = '';

    if (!name.value.trim()) { nameErr.textContent = 'Name is required.'; valid = false; }
    if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { emailErr.textContent = 'Enter a valid email.'; valid = false; }
    if (!msg.value.trim()) { msgErr.textContent = 'Message is required.'; valid = false; }

    if (!valid) return;

    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      form.reset();
      const success = document.getElementById('formSuccess');
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1800);
  });
}

/* ============ BOOKING MODAL ============ */
function openModal(subtitle = '') {
  const modal = document.getElementById('bookingModal');
  const sub = document.getElementById('modalSubtitle');
  if (subtitle) sub.textContent = subtitle;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('bookingModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initBookingModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('bookingModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.textContent = 'Processing…'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Confirm Booking'; btn.disabled = false;
      e.target.reset();
      document.getElementById('bookingSuccess').style.display = 'block';
      setTimeout(() => {
        document.getElementById('bookingSuccess').style.display = 'none';
        closeModal();
        showToast('🎉 Booking confirmed! Check your email for details.');
      }, 3000);
    }, 2000);
  });
}

/* ============ LIGHTBOX ============ */
function openLightbox(index) {
  currentGalleryIndex = index;
  document.getElementById('lightboxImg').src = GALLERY_IMGS[index].src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function initLightbox() {
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryShown) % galleryShown;
    document.getElementById('lightboxImg').src = GALLERY_IMGS[currentGalleryIndex].src;
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryShown;
    document.getElementById('lightboxImg').src = GALLERY_IMGS[currentGalleryIndex].src;
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
    if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
  });
}

/* ============ NEWSLETTER ============ */
function initNewsletter() {
  document.getElementById('nlSubmit').addEventListener('click', () => {
    const email = document.getElementById('nlEmail').value;
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      showToast('⚠️ Please enter a valid email address.');
      return;
    }
    document.getElementById('nlEmail').value = '';
    const success = document.getElementById('nlSuccess');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  });
}

/* ============ BACK TO TOP ============ */
function initBackToTop() {
  document.getElementById('backTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function toggleBackTop() {
  document.getElementById('backTop').classList.toggle('show', window.scrollY > 400);
}

/* ============ SCROLL REVEAL ============ */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
}

/* ============ STAT COUNTERS ============ */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + (target > 100 ? '+' : '');
  }, 16);
}

/* ============ HELPERS ============ */
function animateGrid(gridId, renderFn) {
  const grid = document.getElementById(gridId);
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(16px)';
  setTimeout(() => {
    renderFn();
    grid.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'none';
  }, 200);
}

function showToast(msg) {
  let toast = document.getElementById('wanderlux-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'wanderlux-toast';
    toast.style.cssText = `
      position:fixed; bottom:32px; left:50%; transform:translateX(-50%) translateY(20px);
      background:#1a1610; border:1px solid rgba(201,168,76,0.3);
      color:#f5efe6; font-family:'DM Sans',sans-serif; font-size:14px;
      padding:14px 28px; border-radius:40px; z-index:9990;
      opacity:0; transition:all 0.4s ease; white-space:nowrap;
      box-shadow:0 12px 40px rgba(0,0,0,0.5);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 3500);
}
