/**
 * VENUGOPAL CHEPURI - PREMIUM WEBSITE SCRIPTS
 */

document.addEventListener("DOMContentLoaded", () => {
  // Render pages dynamically first if data is present
  if (typeof achievements !== "undefined") renderAchievements();
  if (typeof certificates !== "undefined") renderCertificates();
  if (typeof streamings !== "undefined") renderStreamings();
  if (typeof press !== "undefined") renderPress();

  initSplashScreen();
  initMobileMenu();
  initLightbox();
  initLazyLoading();
  initImageErrorHandling();
  
  // Refined Motion Effects
  initScrollAnimations();
  initStaggerDelays();
  
  // Custom interactive scripts per page
  initCertificatesLightbox();
  initPressLightbox();
  initSlideshows();
  initCountUpAnimations();
  initParallaxBackground();
  initAchievementModal();
});

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      toggleBtn.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        toggleBtn.classList.remove("open");
      });
    });
  }
}

/* ==========================================================================
   MOTION EFFECTS (SCROLL-TRIGGER & STAGGER)
   ========================================================================== */
function initScrollAnimations() {
  // Add scroll-animate class dynamically to all entry cards and headers
  const animElements = document.querySelectorAll(".card, .press-card, .cert-card, .streaming-card, .section-header, .tier-header");
  
  animElements.forEach(el => {
    el.classList.add("scroll-animate");
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  }, { 
    threshold: 0.05,
    rootMargin: "0px 0px -50px 0px" // triggers slightly before entry
  });

  animElements.forEach(el => observer.observe(el));
}

function initStaggerDelays() {
  // Assign delays for load-in staggered effects
  const staggerContainers = document.querySelectorAll(".bento-grid, .card-grid, .cert-grid, .streaming-grid, .press-grid");
  
  staggerContainers.forEach(container => {
    const items = container.querySelectorAll(".card, .press-card, .cert-card, .streaming-card");
    items.forEach((item, index) => {
      item.classList.add("stagger-item");
      item.style.setProperty("--delay", index % 8); // Cycle pattern to avoid huge lag on large grids
    });
  });
}

/* ==========================================================================
   ACCESSIBLE LIGHTBOX / ZOOM SYSTEM
   ========================================================================== */
let lightboxItems = [];
let currentLightboxIndex = -1;

function initLightbox() {
  if (!document.getElementById("lightbox-modal")) {
    const modalHTML = `
      <div id="lightbox-modal" class="lightbox-modal" role="dialog" aria-modal="true" aria-hidden="true">
        <button class="lightbox-close" aria-label="Close lightbox">✕ Close</button>
        <button class="lightbox-btn lightbox-prev" aria-label="Previous image">❮</button>
        <div class="lightbox-content-wrapper">
          <div id="lightbox-media-container"></div>
          <div class="lightbox-caption">
            <h3 id="lightbox-title">Title</h3>
            <p id="lightbox-desc">Description</p>
          </div>
        </div>
        <button class="lightbox-btn lightbox-next" aria-label="Next image">❯</button>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
  }

  const modal = document.getElementById("lightbox-modal");
  const mediaContainer = document.getElementById("lightbox-media-container");
  const titleEl = document.getElementById("lightbox-title");
  const descEl = document.getElementById("lightbox-desc");
  const closeBtn = modal.querySelector(".lightbox-close");
  const prevBtn = modal.querySelector(".lightbox-prev");
  const nextBtn = modal.querySelector(".lightbox-next");

  let focusableElements = [];
  let firstFocusable = null;
  let lastFocusable = null;

  const updateFocusable = () => {
    focusableElements = Array.from(modal.querySelectorAll('button, [tabindex="0"]'));
    firstFocusable = focusableElements[0];
    lastFocusable = focusableElements[focusableElements.length - 1];
  };

  window.openLightbox = (index, itemsList) => {
    lightboxItems = itemsList;
    currentLightboxIndex = index;
    
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    
    renderLightboxItem();
    updateFocusable();
    if (firstFocusable) firstFocusable.focus();
  };

  const closeLightbox = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    mediaContainer.innerHTML = "";
    
    if (currentLightboxIndex !== -1 && lightboxItems[currentLightboxIndex]?.triggerElement) {
      lightboxItems[currentLightboxIndex].triggerElement.focus();
    }
  };

  const renderLightboxItem = () => {
    if (currentLightboxIndex < 0 || currentLightboxIndex >= lightboxItems.length) return;
    const item = lightboxItems[currentLightboxIndex];

    mediaContainer.innerHTML = "";
    
    const captionEl = modal.querySelector(".lightbox-caption");
    if (item.title || item.desc) {
      titleEl.textContent = item.title || "";
      descEl.textContent = item.desc || "";
      if (captionEl) captionEl.style.display = "block";
    } else {
      titleEl.textContent = "";
      descEl.textContent = "";
      if (captionEl) captionEl.style.display = "none";
    }

    const ext = item.src.split("?")[0].split("#")[0].split(".").pop().toLowerCase();
    
    if (ext === "pdf") {
      const embed = document.createElement("embed");
      embed.src = item.src;
      embed.type = "application/pdf";
      embed.className = "lightbox-embed";
      mediaContainer.appendChild(embed);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Certificate Image";
      img.className = "lightbox-img";
      mediaContainer.appendChild(img);
    }
  };

  const navigateLightbox = (direction) => {
    if (lightboxItems.length <= 1) return;
    currentLightboxIndex = (currentLightboxIndex + direction + lightboxItems.length) % lightboxItems.length;
    renderLightboxItem();
  };

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => navigateLightbox(-1));
  nextBtn.addEventListener("click", () => navigateLightbox(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      navigateLightbox(-1);
    } else if (e.key === "ArrowRight") {
      navigateLightbox(1);
    } else if (e.key === "Tab") {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus();
          e.preventDefault();
        }
      }
    }
  });
}

/* ==========================================================================
   LAZY LOADING FOR VIDEOS & IFRAMES
   ========================================================================== */
function initLazyLoading() {
  const lazyElements = document.querySelectorAll("iframe[data-src]");
  
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const iframe = entry.target;
          iframe.src = iframe.getAttribute("data-src");
          iframe.removeAttribute("data-src");
          obs.unobserve(iframe);
        }
      });
    });
    
    lazyElements.forEach(el => observer.observe(el));
  } else {
    lazyElements.forEach(el => {
      el.src = el.getAttribute("data-src");
    });
  }
}

/* ==========================================================================
   ERROR HANDLING AND GRACEFUL PLACEHOLDERS
   ========================================================================== */
function initImageErrorHandling() {
  const images = document.querySelectorAll("img");
  
  images.forEach(img => {
    img.style.opacity = "0";
    img.style.transition = "opacity 0.4s ease-in-out";
    
    img.addEventListener("load", () => {
      img.style.opacity = "1";
      const shimmerContainer = img.closest(".skeleton");
      if (shimmerContainer) {
        shimmerContainer.classList.remove("skeleton");
      }
    });

    img.addEventListener("error", () => {
      img.style.opacity = "1";
      img.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%231e293b'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%2394a3b8'>Media Unavailable</text></svg>";
      img.classList.add("media-broken");
      
      const shimmerContainer = img.closest(".skeleton");
      if (shimmerContainer) {
        shimmerContainer.classList.remove("skeleton");
      }
    });
    
    if (img.complete) {
      img.dispatchEvent(new Event("load"));
    }
  });
}



/* ==========================================================================
   STATIC CERTIFICATES LIGHTBOX MAPPINGS
   ========================================================================== */
function initCertificatesLightbox() {
  const cards = document.querySelectorAll(".cert-item");
  if (cards.length === 0) return;

  const itemsListForLightbox = [];

  cards.forEach((card, index) => {
    const src = card.getAttribute("data-src") || card.querySelector("img")?.src || "";
    const title = card.getAttribute("data-title") || "";
    const desc = card.getAttribute("data-desc") || "";
    
    itemsListForLightbox.push({
      src: src,
      title: title,
      desc: desc,
      triggerElement: card
    });

    card.onclick = (e) => {
      e.preventDefault();
      window.openLightbox(index, itemsListForLightbox);
    };
  });
}

/* ==========================================================================
   3-SECOND PRELOADER SPLASH SCREEN
   ========================================================================== */
function initSplashScreen() {
  const splash = document.getElementById("splash-screen");
  const progressFill = document.querySelector(".splash-progress-fill");
  const counter = document.querySelector(".splash-counter");
  
  if (!splash) return;

  // Check if splash screen was already shown in this session
  if (sessionStorage.getItem("splashScreenShown")) {
    splash.style.display = "none";
    document.body.style.overflow = "";
    return;
  }

  // Disable scroll while splash screen is active
  document.body.style.overflow = "hidden";
  
  // Set trigger timeout to fill progress bar smoothly over 3 seconds
  setTimeout(() => {
    if (progressFill) {
      progressFill.style.transition = "width 2.8s linear";
      progressFill.style.width = "100%";
    }
  }, 100);

  // Animate the counter percentage from 0% to 100%
  let count = 0;
  const target = 100;
  const duration = 2700; // Complete counter tick slightly before fade-out begins
  const stepTime = Math.abs(Math.floor(duration / target));
  
  const timer = setInterval(() => {
    count++;
    if (counter) counter.textContent = `${count}%`;
    if (count >= target) {
      clearInterval(timer);
    }
  }, stepTime);

  // Fade out splash screen and restore scroll after exactly 3 seconds (3000ms)
  setTimeout(() => {
    splash.classList.add("fade-out");
    document.body.style.overflow = "";
    sessionStorage.setItem("splashScreenShown", "true");
  }, 3000);
}

/* ==========================================================================
   DYNAMIC RENDERING SYSTEM
   ========================================================================== */

function renderMediaHTML(item) {
  if (item.images && item.images.length > 1) {
    const slidesHTML = item.images.map((img, index) => {
      const activeClass = index === 0 ? "active" : "";
      return `<img src="${img}" class="slide ${activeClass}" alt="${item.alt || item.title}" loading="lazy" />`;
    }).join("\n");

    const dotsHTML = item.images.map((_, index) => {
      const activeClass = index === 0 ? "active" : "";
      return `<span class="dot ${activeClass}" data-slide="${index}"></span>`;
    }).join("\n");

    return `
      <div class="card-media skeleton slideshow-container">
        <div class="slides-wrapper">
          ${slidesHTML}
        </div>
        <div class="slideshow-dots">
          ${dotsHTML}
        </div>
      </div>
    `;
  } else {
    const imgSrc = (item.images && item.images.length > 0) ? item.images[0] : "";
    return `
      <div class="card-media skeleton">
        <img src="${imgSrc}" alt="${item.alt || item.title}" loading="lazy" />
      </div>
    `;
  }
}

function formatCountUpText(text) {
  if (!text) return "";
  return text.replace(/\b(\d[\d,]*)\b/g, (match) => {
    const cleanNum = match.replace(/,/g, "");
    if (!isNaN(cleanNum)) {
      const num = parseInt(cleanNum, 10);
      if (cleanNum.length === 4 && num >= 1900 && num <= 2100) {
        return match;
      }
      return `<span class="count-up" data-target="${cleanNum}">${match}</span>`;
    }
    return match;
  });
}

function renderAchievements() {
  const featuredGrid = document.querySelector(".featured-grid");
  const standardGrid = document.querySelector(".standard-grid");
  const compactGrid = document.querySelector(".compact-grid");

  if (!featuredGrid && !standardGrid && !compactGrid) return;

  // Clear existing content if any
  if (featuredGrid) featuredGrid.innerHTML = "";
  if (standardGrid) standardGrid.innerHTML = "";
  if (compactGrid) compactGrid.innerHTML = "";

  achievements.forEach(item => {
    const titleFormatted = formatCountUpText(item.title);
    const resultFormatted = formatCountUpText(item.result);
    const descFormatted = formatCountUpText(item.desc);
    const statFormatted = formatCountUpText(item.stat);
    
    // Process prize format
    let prizeFormatted = "";
    if (item.prize) {
      let formattedVal = formatCountUpText(item.prize);
      if (/^\d/.test(item.prize.trim())) {
        prizeFormatted = `₹${formattedVal}`;
      } else {
        prizeFormatted = formattedVal;
      }
    }
    
    const mediaHTML = renderMediaHTML(item);

    if (item.tier === "signature" && featuredGrid) {
      const prizeMeta = prizeFormatted ? `<span><strong>Prize:</strong> ${prizeFormatted}</span>` : "";
      const organizerMeta = item.organizer ? `<span><strong>Organizer:</strong> ${item.organizer}</span>` : "";
      
      featuredGrid.insertAdjacentHTML("beforeend", `
        <article class="card card-featured achievement-item" data-organizer="${item.organizer || ""}">
          ${mediaHTML}
          <div class="card-body-wrapper">
            <div>
              <div class="card-tag">${resultFormatted}</div>
              <h3>${titleFormatted}</h3>
              <p>${descFormatted}</p>
            </div>
            <div class="card-meta">
              ${prizeMeta}
              ${organizerMeta}
            </div>
          </div>
        </article>
      `);
    } else if (item.tier === "podium" && standardGrid) {
      const prizeMeta = prizeFormatted ? `<span><strong>Prize:</strong> ${prizeFormatted}</span>` : "";
      const organizerMeta = item.organizer ? `<span><strong>Organizer:</strong> ${item.organizer}</span>` : "";
      
      standardGrid.insertAdjacentHTML("beforeend", `
        <article class="card card-podium achievement-item" data-organizer="${item.organizer || ""}">
          <div class="card-tag">${resultFormatted}</div>
          ${mediaHTML}
          <h3>${titleFormatted}</h3>
          <p>${descFormatted}</p>
          <div class="card-meta">
            ${organizerMeta}
            ${prizeMeta}
          </div>
        </article>
      `);
    } else if (item.tier === "list" && compactGrid) {
      const organizerMeta = item.organizer ? ` &middot; ${item.organizer}` : "";
      const statMeta = item.stat ? ` &middot; ${statFormatted}` : "";
      
      compactGrid.insertAdjacentHTML("beforeend", `
        <article class="card card-compact achievement-item" data-organizer="${item.organizer || ""}">
          <div class="compact-icon">🏆</div>
          <div class="compact-info">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px;">
              <h3>${titleFormatted}</h3>
              <span class="card-tag" style="margin-bottom: 0; align-self: center; padding: 2px 10px; font-size: 0.7rem;">${resultFormatted}</span>
            </div>
            <p>${descFormatted}${organizerMeta}${statMeta}</p>
          </div>
        </article>
      `);
    }
  });
}

function renderCertificates() {
  const certGrid = document.querySelector(".cert-grid");
  if (!certGrid) return;

  certGrid.innerHTML = "";

  certificates.forEach(item => {
    let mediaHTML = "";
    if (item.type === "pdf") {
      mediaHTML = `
        <div class="card-media">
          <div class="pdf-icon-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            </svg>
            <span>PDF Document</span>
          </div>
        </div>
      `;
    } else {
      mediaHTML = `
        <div class="card-media skeleton">
          <img src="${item.image}" alt="${item.caption}" loading="lazy" />
        </div>
      `;
    }

    const typeAttr = item.type === "pdf" ? ' data-type="pdf"' : "";
    const srcAttr = item.type === "pdf" ? ` data-src="${item.image}"` : "";

    certGrid.insertAdjacentHTML("beforeend", `
      <div class="card cert-card cert-item" data-category="${item.category || ""}"${typeAttr}${srcAttr} data-title="" data-desc="">
        ${mediaHTML}
      </div>
    `);
  });
}

function renderStreamings() {
  const streamingGrid = document.querySelector(".streaming-grid");
  if (!streamingGrid) return;

  streamingGrid.innerHTML = "";

  streamings.forEach(item => {
    let mediaHTML = "";
    if (item.platform === "youtube") {
      mediaHTML = `
        <div class="streaming-media">
          <iframe data-src="${item.videoUrl}" title="${item.title} video" allowfullscreen loading="lazy"></iframe>
        </div>
      `;
    } else if (item.platform === "instagram") {
      mediaHTML = `
        <div class="streaming-media">
          <a href="${item.videoUrl}" target="_blank" rel="noopener noreferrer" class="watch-on-instagram" aria-label="Watch ${item.title} on Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>Watch on Instagram</span>
          </a>
        </div>
      `;
    }

    streamingGrid.insertAdjacentHTML("beforeend", `
      <article class="card streaming-card">
        <h3>${item.title}</h3>
        <p>${item.desc || ""}</p>
        ${mediaHTML}
      </article>
    `);
  });
}

function renderPress() {
  const pressGrid = document.querySelector(".press-grid");
  if (!pressGrid) return;

  pressGrid.innerHTML = "";

  press.forEach(item => {
    pressGrid.insertAdjacentHTML("beforeend", `
      <article class="press-card">
        <div class="press-header">
          <span class="publication-name">${item.publication}</span>
          <span class="press-date">${item.date}</span>
        </div>
        <div class="press-image-wrapper skeleton" role="button" aria-label="Zoom in on ${item.publication} clipping" tabindex="0">
          <img src="${item.image}" alt="${item.publication} clipping showing achievements" loading="lazy" />
        </div>
        <p class="press-caption">${item.caption}</p>
      </article>
    `);
  });
}

function initPressLightbox() {
  const cards = document.querySelectorAll(".press-image-wrapper");
  if (cards.length === 0 || typeof press === "undefined") return;

  const itemsListForLightbox = press.map((item, idx) => ({
    src: item.image,
    title: item.publication,
    desc: item.caption.replace(/<[^>]*>/g, ""), // strip HTML tags for simple text desc
    triggerElement: cards[idx]
  }));

  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      window.openLightbox(index, itemsListForLightbox);
    });
    
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.openLightbox(index, itemsListForLightbox);
      }
    });
  });
}

/* ==========================================================================
   ACHIEVEMENT SLIDESHOW LOGIC
   ========================================================================== */
function initSlideshows() {
  const slideshows = document.querySelectorAll(".slideshow-container");
  if (slideshows.length === 0) return;

  slideshows.forEach(container => {
    const slides = container.querySelectorAll(".slide");
    const dots = container.querySelectorAll(".dot");
    if (slides.length <= 1) return;

    let currentIndex = 0;
    let intervalId = null;

    function showSlide(index) {
      slides.forEach(slide => slide.classList.remove("active"));
      dots.forEach(dot => dot.classList.remove("active"));

      slides[index].classList.add("active");
      dots[index].classList.add("active");
      currentIndex = index;
    }

    function startInterval() {
      intervalId = setInterval(() => {
        let nextIndex = (currentIndex + 1) % slides.length;
        showSlide(nextIndex);
      }, 3500); // Auto-rotate every 3.5 seconds
    }

    function stopInterval() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    // Setup dot click events
    dots.forEach((dot, dotIdx) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent triggering parent card lightbox/click
        showSlide(dotIdx);
        stopInterval();
        startInterval(); // Reset timer on click
      });
    });

    // Start auto rotation
    startInterval();

    // Pause auto-rotation on hover
    const card = container.closest(".card");
    if (card) {
      card.addEventListener("mouseenter", stopInterval);
      card.addEventListener("mouseleave", startInterval);
    }
  });
}

/* ==========================================================================
   STATS COUNT-UP ANIMATION
   ========================================================================== */
function initCountUpAnimations() {
  const elements = document.querySelectorAll(".count-up");
  if (elements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.classList.contains("counted")) return;
        el.classList.add("counted");

        const targetVal = parseFloat(el.getAttribute("data-target"));
        if (isNaN(targetVal)) return;

        let startVal = 0;
        const duration = 1800; // Animate count-up over 1.8 seconds
        const startTime = performance.now();

        function run(timestamp) {
          const progress = Math.min((timestamp - startTime) / duration, 1);
          const currentVal = Math.floor(progress * targetVal);
          
          el.textContent = currentVal.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(run);
          } else {
            el.textContent = targetVal.toLocaleString();
          }
        }
        requestAnimationFrame(run);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   PARALLAX BACKGROUND MOVEMENT
   ========================================================================== */
function initParallaxBackground() {
  const orb1 = document.querySelector(".orb-1");
  const orb2 = document.querySelector(".orb-2");
  const orb3 = document.querySelector(".orb-3");

  if (!orb1 && !orb2 && !orb3) return;

  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    
    // Slow scrolling parallax translations
    if (orb1) orb1.style.transform = `translateY(${scrolled * 0.12}px)`;
    if (orb2) orb2.style.transform = `translateY(${scrolled * -0.08}px)`;
    if (orb3) orb3.style.transform = `translateY(${scrolled * 0.04}px)`;
  });
}

/* ==========================================================================
   ACHIEVEMENT POPUP DETAIL MODAL
   ========================================================================== */
function initAchievementModal() {
  const modal = document.getElementById("achievement-modal");
  if (!modal) return;

  const modalContent = modal.querySelector(".modal-content");
  const modalBody = modal.querySelector(".modal-body-content");
  const closeBtn = modal.querySelector(".modal-close");
  const backdrop = modal.querySelector(".modal-backdrop");
  
  let currentModalSlideIndex = 0;
  let modalSlideshowInterval = null;
  let activeAchievement = null;

  // Add click listener on document for achievements (event delegation)
  document.addEventListener("click", (e) => {
    // Avoid modal trigger when clicking dots or interactive elements
    if (e.target.closest(".dot") || e.target.closest("a, button") || e.target.closest(".modal-close") || e.target.closest(".modal-arrow") || e.target.closest(".modal-dot")) return;

    const card = e.target.closest(".achievement-item");
    if (!card) return;

    // Get achievement title
    const titleHeader = card.querySelector("h3");
    if (!titleHeader) return;
    const titleText = titleHeader.textContent.trim();

    // Find the achievement object in achievements array by title
    const ach = achievements.find(item => item.title.trim() === titleText);
    if (!ach) return;

    activeAchievement = ach;
    
    // Open modal with zoom animation originating from clicked card
    openModal(card, ach);
  });

  function openModal(card, ach) {
    // Populate content
    populateModalContent(ach);

    // Disable background scroll
    document.body.style.overflow = "hidden";

    // Set transform-origin
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    // Setup active state:
    // First display the modal as block but invisible to measure client rect
    modal.style.display = "flex";
    
    const contentRect = modalContent.getBoundingClientRect();
    const originX = cardCenterX - contentRect.left;
    const originY = cardCenterY - contentRect.top;

    modalContent.style.transformOrigin = `${originX}px ${originY}px`;

    // Force reflow
    modalContent.offsetHeight;

    // Animate active state
    modal.classList.add("active");

    // Initialize slideshow inside modal
    initModalSlideshow(ach);

    // Run count-up animations for numbers
    animateModalCountUps();
  }

  function closeModal() {
    if (!modal.classList.contains("active")) return;
    
    modal.classList.remove("active");
    document.body.style.overflow = "";

    // Clear slideshow interval
    if (modalSlideshowInterval) {
      clearInterval(modalSlideshowInterval);
      modalSlideshowInterval = null;
    }

    // Hide after animation finishes (550ms is the scale transition time)
    setTimeout(() => {
      if (!modal.classList.contains("active")) {
        modal.style.display = "none";
        modalBody.innerHTML = "";
      }
    }, 550);
  }

  function populateModalContent(ach) {
    // Create media HTML (slideshow or single image)
    let mediaHTML = "";
    if (ach.images && ach.images.length > 1) {
      const slides = ach.images.map((img, idx) => {
        const activeClass = idx === 0 ? "active" : "";
        return `<img src="${img}" class="modal-slide ${activeClass}" alt="${ach.alt || ach.title}" />`;
      }).join("\n");

      const dots = ach.images.map((_, idx) => {
        const activeClass = idx === 0 ? "active" : "";
        return `<span class="modal-dot ${activeClass}" data-index="${idx}"></span>`;
      }).join("\n");

      mediaHTML = `
        <div class="modal-media-wrapper">
          <div class="modal-slides-wrapper">
            ${slides}
          </div>
          <button class="modal-arrow modal-arrow-left" aria-label="Previous slide">❮</button>
          <button class="modal-arrow modal-arrow-right" aria-label="Next slide">❯</button>
          <div class="modal-dots">
            ${dots}
          </div>
        </div>
      `;
    } else {
      const imgSrc = (ach.images && ach.images.length > 0) ? ach.images[0] : "";
      mediaHTML = `
        <div class="modal-media-wrapper">
          <img src="${imgSrc}" class="modal-slide active" alt="${ach.alt || ach.title}" />
        </div>
      `;
    }

    // Stats variables
    const rankVal = ach.rank || ach.result || "N/A";
    const prizeVal = ach.prize || ach.stat || "Merit Winnings";
    const teamsVal = ach.teams || "1,000+";

    // Format stats with count-up tags if they are numeric
    const rankFormatted = formatCountUpText(rankVal);
    const prizeFormatted = formatCountUpText(prizeVal);
    const teamsFormatted = formatCountUpText(teamsVal);

    // Tags list
    const tagsHTML = `
      <div class="modal-tag">Category: <span>${ach.category || "National"}</span></div>
      <div class="modal-tag">Mode: <span>${ach.mode || "Offline"}</span></div>
      <div class="modal-tag">Year: <span>${ach.year || "2023"}</span></div>
    `;

    modalBody.innerHTML = `
      ${mediaHTML}
      <div class="modal-info-body">
        <div class="modal-header-info">
          <h2 class="modal-title">${ach.title}</h2>
          <div class="modal-organizer">Organized by <span>${ach.organizer || "Independent"}</span></div>
        </div>
        
        <div class="modal-stats-row">
          <div class="modal-stat-box">
            <span class="modal-stat-val count-up-stat">${rankFormatted}</span>
            <span class="modal-stat-lbl">Result / Rank</span>
          </div>
          <div class="modal-stat-box">
            <span class="modal-stat-val count-up-stat">${prizeFormatted}</span>
            <span class="modal-stat-lbl">Prizes & Stats</span>
          </div>
          <div class="modal-stat-box">
            <span class="modal-stat-val count-up-stat">${teamsFormatted}</span>
            <span class="modal-stat-lbl">Teams / Competitors</span>
          </div>
        </div>
        
        <div class="modal-story">
          <h4>Competition Story & Details</h4>
          <p>${ach.desc || "A brilliant victory achieved through rigorous contest and standard general/tech knowledge trivia."}</p>
        </div>
        
        <div class="modal-tags">
          ${tagsHTML}
        </div>
      </div>
    `;
  }

  function initModalSlideshow(ach) {
    if (!ach.images || ach.images.length <= 1) return;
    
    currentModalSlideIndex = 0;
    const slides = modalBody.querySelectorAll(".modal-slide");
    const dots = modalBody.querySelectorAll(".modal-dot");
    const leftArrow = modalBody.querySelector(".modal-arrow-left");
    const rightArrow = modalBody.querySelector(".modal-arrow-right");
    const mediaWrapper = modalBody.querySelector(".modal-media-wrapper");

    function showSlide(idx) {
      currentModalSlideIndex = idx;
      slides.forEach((slide, sIdx) => {
        slide.classList.toggle("active", sIdx === idx);
      });
      dots.forEach((dot, dIdx) => {
        dot.classList.toggle("active", dIdx === idx);
      });
    }

    function nextSlide() {
      const nextIdx = (currentModalSlideIndex + 1) % slides.length;
      showSlide(nextIdx);
    }

    function prevSlide() {
      const prevIdx = (currentModalSlideIndex - 1 + slides.length) % slides.length;
      showSlide(prevIdx);
    }

    function startTimer() {
      if (modalSlideshowInterval) clearInterval(modalSlideshowInterval);
      modalSlideshowInterval = setInterval(nextSlide, 3500);
    }

    function stopTimer() {
      if (modalSlideshowInterval) clearInterval(modalSlideshowInterval);
    }

    if (leftArrow && rightArrow) {
      leftArrow.addEventListener("click", (e) => {
        e.stopPropagation();
        prevSlide();
        startTimer();
      });
      rightArrow.addEventListener("click", (e) => {
        e.stopPropagation();
        nextSlide();
        startTimer();
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        showSlide(idx);
        startTimer();
      });
    });

    // Touch support (swipe) for mobile
    let startX = 0;
    mediaWrapper.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      stopTimer();
    }, { passive: true });

    mediaWrapper.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
      startTimer();
    }, { passive: true });

    // Hover pause
    mediaWrapper.addEventListener("mouseenter", stopTimer);
    mediaWrapper.addEventListener("mouseleave", startTimer);

    startTimer();
  }

  function animateModalCountUps() {
    const elements = modalBody.querySelectorAll(".count-up");
    elements.forEach(el => {
      el.classList.add("counted");
      const targetVal = parseFloat(el.getAttribute("data-target"));
      if (isNaN(targetVal)) return;

      const duration = 1500;
      const startTime = performance.now();

      function run(timestamp) {
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const currentVal = Math.floor(progress * targetVal);
        
        el.textContent = currentVal.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(run);
        } else {
          el.textContent = targetVal.toLocaleString();
        }
      }
      requestAnimationFrame(run);
    });
  }

  // Close triggers
  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}
