// ── Marquee: rAF-driven, continuous accumulation — zero reset flash ───────────
function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;

  // 1. Clone the original set of cards
  const origCards = Array.from(track.querySelectorAll('.marquee-card'));
  origCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  // 2. Measure exact pixel distance from card[0] to its clone
  void track.offsetWidth;
  const allCards = track.querySelectorAll('.marquee-card');
  const loopWidth =
    allCards[origCards.length].getBoundingClientRect().left -
    allCards[0].getBoundingClientRect().left;

  if (loopWidth <= 0) return;

  // 3. rAF loop — x grows forever; subtracting loopWidth is invisible because
  //    at that exact point the cloned content is pixel-identical to the original.
  //    The transform value itself never jumps → zero reset flash.
  let x = 0;
  let paused = false;
  let lastTime = null;
  const pxPerMs = loopWidth / 45000; // one full loop in 45 s

  const marquee = track.closest('.marquee');
  if (marquee) {
    marquee.addEventListener('mouseenter', () => { paused = true; });
    marquee.addEventListener('mouseleave', () => { paused = false; });
  }

  function tick(now) {
    if (lastTime !== null && !paused) {
      const dt = Math.min(now - lastTime, 100); // clamp: prevents huge jump after tab switch
      x += pxPerMs * dt;
      if (x >= loopWidth) x -= loopWidth;
      track.style.transform = `translate3d(-${x}px, 0, 0)`;
    }
    lastTime = now;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.addEventListener('DOMContentLoaded', () => {
  initMarquee();
    // Navigation Scroll Effect
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('py-4', 'bg-white/80', 'backdrop-blur-xl', 'border-b', 'border-slate-100', 'shadow-sm');
            nav.classList.remove('py-6', 'bg-transparent');
        } else {
            nav.classList.add('py-6', 'bg-transparent');
            nav.classList.remove('py-4', 'bg-white/80', 'backdrop-blur-xl', 'border-b', 'border-slate-100', 'shadow-sm');
        }
    });

    // Smooth Scroll
    document.querySelectorAll('[data-scroll-to]').forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-scroll-to');
            if (targetId === 'top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Accordion Logic
    document.querySelectorAll('.accordion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.accordion-item');
            // Toggle current
            item.classList.toggle('is-open');
        });
    });

    // Modal Logic
    const bookingModal = document.getElementById('bookingModal');
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('mainVideoPlayer');

    // Open booking modal
    document.querySelectorAll('.open-booking').forEach(btn => {
        btn.addEventListener('click', () => {
            bookingModal.classList.remove('hidden');
        });
    });

    // Open video modal
    document.querySelectorAll('.open-video').forEach(btn => {
        btn.addEventListener('click', () => {
            videoModal.classList.remove('hidden');
            if (videoPlayer) {
                // optionally play the video if present
                videoPlayer.play().catch(e => console.log('Autoplay prevented', e));
            }
        });
    });

    // Close Modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            bookingModal.classList.add('hidden');
            videoModal.classList.add('hidden');
            if (videoPlayer) {
                videoPlayer.pause();
            }
        });
    });

    // Close modals when clicking outside content
    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.add('hidden');
        }
        if (e.target === videoModal) {
            videoModal.classList.add('hidden');
            if (videoPlayer) {
                videoPlayer.pause();
            }
        }
    });

    // Handle Booking Form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thanks! We'll reach out soon.");
            bookingModal.classList.add('hidden');
            bookingForm.reset();
        });
    }
});
