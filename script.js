/* ==========================================================================
   TAB SWITCHING LOGIC WITH SMOOTH FADE
   ========================================================================== */

function showTab(tabId) {
  const tabs = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.nav-btn');

  // Fade out current tab
  tabs.forEach(tab => {
    tab.classList.remove('active');
  });

  // Remove active state from all buttons
  buttons.forEach(btn => btn.classList.remove('active-tab'));

  // Ensure DOM updates layout before adding active class (forces reflow for animation)
  setTimeout(() => {
    document.getElementById(tabId).classList.add('active');
  }, 50);

  // Add active state to clicked button
  event.target.classList.add('active-tab');
}

/* ==========================================================================
   3D TILT EFFECT FOR CARDS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.card, .quiz-card, .clipping-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
  });

  function handleMouseMove(e) {
    const card = this;
    const cardRect = card.getBoundingClientRect();
    
    // Calculate mouse position relative to the center of the card
    const x = e.clientX - cardRect.left;
    const y = e.clientY - cardRect.top;
    
    const centerX = cardRect.width / 2;
    const centerY = cardRect.height / 2;
    
    const maxTilt = 10; // degrees
    
    const tiltX = ((y - centerY) / centerY) * -maxTilt;
    const tiltY = ((x - centerX) / centerX) * maxTilt;
    
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
  }

  function handleMouseLeave() {
    const card = this;
    card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
  }
});
