/**
 * BharatVerse — Main Application Controller
 * Orchestrates navigation, story library filtering, explore category cards,
 * easter egg detection, audio toggles, scroll reveals, and responsive UI interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Canvas Particles
  if (window.ParticleEngine) {
    window.particlesInstance = new window.ParticleEngine('hero-canvas');
  }

  // 2. Initialize Components
  window.indiaMap = new window.IndiaMapController();
  window.storyEngine = new window.StoryEngine();
  window.modesTransformer = new window.StoryModesTransformer();

  // 3. Initialize Story Library & Explore Categories
  initStoryLibrary();

  // 4. Initialize Logo Easter Egg Clicker
  initEasterEgg();

  // 5. Initialize Soundscape Toggle
  initAudioToggle();

  // 6. Initialize Mobile Menu
  initMobileMenu();

  // 7. Smooth Scroll CTAs
  initNavigationScroll();

  // 8. Subtle Scroll Reveal Observer
  initScrollReveal();
});

/* ==========================================================================
   STORY LIBRARY & EXPLORE CATEGORIES (7 Categories + Search)
   ========================================================================== */
const CATEGORY_LABELS = {
  all: 'All',
  festivals: 'Festivals',
  monuments: 'Monuments',
  traditions: 'Traditions',
  figures: 'Historical Figures',
  folktales: 'Folk Tales',
  hidden: 'Hidden India',
  crafts: 'Art & Handicrafts'
};

function initStoryLibrary() {
  const container = document.getElementById('library-cards-grid');
  const searchInput = document.getElementById('library-search-input');
  const filterPills = document.querySelectorAll('.library-filter-pill');
  const categoryCards = document.querySelectorAll('.explore-category-card[data-category]');

  let activeCategory = 'all';
  let searchQuery = '';

  const updateFilterPillStyles = (selectedCategory) => {
    filterPills.forEach(p => {
      const pillCat = p.getAttribute('data-category');
      if (pillCat === selectedCategory) {
        p.classList.remove('bg-slate-900/60', 'text-slate-300');
        p.classList.add('bg-amber-400', 'text-slate-950', 'font-bold');
      } else {
        p.classList.remove('bg-amber-400', 'text-slate-950', 'font-bold');
        p.classList.add('bg-slate-900/60', 'text-slate-300');
      }
    });
  };

  const setActiveCategory = (category) => {
    const validCategories = Object.keys(CATEGORY_LABELS);
    activeCategory = validCategories.includes(category) ? category : 'all';
    updateFilterPillStyles(activeCategory);
    render();
  };

  const render = () => {
    if (!container || !window.BHARAT_STORIES) return;

    const stories = Object.values(window.BHARAT_STORIES);
    const filtered = stories.filter(story => {
      const matchCat = (activeCategory === 'all') || (story.category === activeCategory);
      const q = searchQuery.toLowerCase();
      const catLabel = (CATEGORY_LABELS[story.category] || story.category || '').toLowerCase();
      const matchSearch = !q ||
        story.title.toLowerCase().includes(q) ||
        story.region.toLowerCase().includes(q) ||
        story.synopsis.toLowerCase().includes(q) ||
        story.category.toLowerCase().includes(q) ||
        catLabel.includes(q);

      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-16 p-8 rounded-2xl border border-amber-500/20 bg-slate-950/60">
          <div class="text-4xl mb-3">🔍</div>
          <h4 class="text-lg font-royal text-amber-300 font-bold">No Stories Found in this Gallery</h4>
          <p class="text-sm text-slate-400 mt-1">Try another keyword or select "All".</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(story => `
      <div class="glass-card-interactive group relative rounded-2xl overflow-hidden p-6 border border-amber-500/20 hover:border-amber-400/60 transition-all flex flex-col justify-between cursor-pointer"
        data-story-id="${story.id}">
        <!-- Top Glow Ambient -->
        <div class="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br from-amber-500/10 via-cyan-500/10 to-transparent blur-2xl group-hover:from-amber-500/25 transition-all pointer-events-none"></div>

        <div>
          <!-- Header Meta -->
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-amber-300 bg-amber-950/80 border border-amber-500/30 rounded-full">
              ${CATEGORY_LABELS[story.category] || story.category}
            </span>
            <span class="text-xs text-slate-400 flex items-center gap-1">
              <span>⏱️ ${story.readingTime}</span>
            </span>
          </div>

          <!-- Icon & Title -->
          <div class="flex items-start gap-3.5 mb-3">
            <span class="text-3xl p-2.5 rounded-xl bg-slate-900/80 border border-amber-500/20 group-hover:scale-110 transition-transform">
              ${story.illustration}
            </span>
            <div>
              <h4 class="font-royal text-lg md:text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                ${story.title}
              </h4>
              <div class="text-xs text-cyan-400 mt-0.5 flex items-center gap-1">
                <span>📍 ${story.region}</span>
              </div>
            </div>
          </div>

          <!-- Synopsis -->
          <p class="text-xs text-slate-300 line-clamp-3 leading-relaxed font-sans mb-4">
            ${story.synopsis}
          </p>
        </div>

        <!-- Card Footer -->
        <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
          <span class="text-[11px] text-slate-400 italic min-w-0 truncate">Mood: ${story.mood}</span>
          <button class="open-story-btn shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-500/20 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/40 hover:border-amber-300 transition-all flex items-center gap-1.5"
            data-story-id="${story.id}">
            <span>Enter Gallery</span>
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>
      </div>
    `).join('');

    // Bind card click triggers
    container.querySelectorAll('.open-story-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sid = btn.getAttribute('data-story-id');
        launchStory(sid);
      });
    });

    container.querySelectorAll('.glass-card-interactive[data-story-id]').forEach(card => {
      card.addEventListener('click', () => {
        const sid = card.getAttribute('data-story-id');
        launchStory(sid);
      });
    });
  };

  const launchStory = (sid) => {
    if (window.storyEngine && sid) {
      window.storyEngine.loadStory(sid);
      const el = document.getElementById('ai-story-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter pills
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const category = pill.getAttribute('data-category') || 'all';
      setActiveCategory(category);
    });
  });

  // Explore Category Cards -> filter & scroll to #explore-section
  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-category') || 'all';
      setActiveCategory(category);

      if (window.AudioExperience) {
        window.AudioExperience.playTempleBell(587.33);
      }

      const exploreSection = document.getElementById('explore-section');
      if (exploreSection) {
        exploreSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      render();
    });
  }

  render();
}

/* ==========================================================================
   SPECIAL HIDDEN EASTER EGG: "The Forgotten Stories"
   Clicking the BharatVerse logo 5 times unlocks the secret museum gallery!
   ========================================================================== */
function initEasterEgg() {
  const logoTrigger = document.getElementById('brand-logo-trigger');
  const secretModal = document.getElementById('easter-egg-modal');
  const secretGrid = document.getElementById('easter-egg-stories-grid');
  const closeBtn = document.getElementById('close-easter-egg');
  const returnBtn = document.getElementById('easter-egg-return-btn');

  let clickCount = 0;
  let resetTimer = null;

  const closeSecretGallery = () => {
    if (!secretModal) return;
    secretModal.classList.add('hidden');
    secretModal.classList.remove('flex');
  };

  if (closeBtn && secretModal) {
    closeBtn.addEventListener('click', closeSecretGallery);
  }

  if (returnBtn && secretModal) {
    returnBtn.addEventListener('click', closeSecretGallery);
  }

  if (secretModal) {
    secretModal.addEventListener('click', (e) => {
      if (e.target === secretModal) {
        closeSecretGallery();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !secretModal.classList.contains('hidden')) {
        closeSecretGallery();
      }
    });
  }

  if (!logoTrigger) return;

  logoTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    clickCount++;

    // Visual shimmer on logo
    logoTrigger.classList.add('scale-105', 'text-amber-300');
    setTimeout(() => logoTrigger.classList.remove('scale-105', 'text-amber-300'), 250);

    // Audio subtle chime
    if (window.AudioExperience) {
      window.AudioExperience.playTempleBell(440 + clickCount * 110);
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      clickCount = 0;
    }, 4000);

    if (clickCount >= 5) {
      clickCount = 0;
      openSecretGallery();
    }
  });

  function openSecretGallery() {
    if (!secretModal) return;

    // Render Forgotten Stories
    if (secretGrid && window.FORGOTTEN_STORIES) {
      secretGrid.innerHTML = window.FORGOTTEN_STORIES.map(story => `
        <div class="p-6 rounded-2xl border border-amber-500/40 bg-gradient-to-b from-amber-950/40 via-slate-900/90 to-slate-950 shadow-2xl relative overflow-hidden group">
          <div class="flex items-center justify-between mb-3">
            <span class="text-3xl">${story.icon}</span>
            <span class="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 font-semibold">
              ${story.rarity}
            </span>
          </div>

          <h4 class="font-royal text-xl font-bold gold-gradient-text mb-1">${story.title}</h4>
          <div class="text-xs text-amber-400/90 font-medium mb-3">📍 ${story.state} • <span class="text-slate-400">${story.period}</span></div>

          <p class="text-xs text-slate-300 leading-relaxed mb-4">${story.description}</p>

          <div class="space-y-2.5 text-xs">
            <div class="p-3 rounded-xl bg-slate-900/80 border border-amber-500/20">
              <span class="text-amber-400 font-semibold">✨ Secret Lore:</span>
              <p class="text-slate-300 mt-1 leading-relaxed">${story.secretLore}</p>
            </div>
            <div class="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/20">
              <span class="text-cyan-400 font-semibold">🛠️ Architectural / Artistic Miracle:</span>
              <p class="text-slate-300 mt-1 leading-relaxed">${story.craftsmanship}</p>
            </div>
          </div>
        </div>
      `).join('');
    }

    secretModal.classList.remove('hidden');
    secretModal.classList.add('flex');

    // Notify Gamification
    if (window.Gamification) {
      window.Gamification.recordSecretUnlock();
    }

    // Audio celebration
    if (window.AudioExperience) {
      window.AudioExperience.playChimeEffect('success');
    }
  }
}

/* ==========================================================================
   AMBIENT AUDIO TOGGLE
   ========================================================================== */
function initAudioToggle() {
  const btn = document.getElementById('ambient-audio-toggle');
  const statusText = document.getElementById('audio-toggle-text');

  if (!btn) return;

  btn.addEventListener('click', () => {
    if (!window.AudioExperience) return;
    const isPlaying = window.AudioExperience.toggleAmbientSound();

    if (isPlaying) {
      if (statusText) statusText.textContent = 'Audio: ON';
      btn.classList.add('border-amber-400', 'text-amber-300', 'bg-amber-500/10');
      btn.classList.remove('border-slate-700', 'text-slate-400');
    } else {
      if (statusText) statusText.textContent = 'Audio: OFF';
      btn.classList.remove('border-amber-400', 'text-amber-300', 'bg-amber-500/10');
      btn.classList.add('border-slate-700', 'text-slate-400');
    }
  });
}

/* ==========================================================================
   MOBILE MENU CONTROLLER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-nav-menu');

  if (!toggleBtn || !menu) return;

  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

/* ==========================================================================
   SMOOTH SCROLLING
   ========================================================================== */
function initNavigationScroll() {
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
}

/* ==========================================================================
   SUBTLE SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
  const revealTargets = document.querySelectorAll('.reveal-on-scroll');
  if (!revealTargets.length) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    revealTargets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealTargets.forEach(el => observer.observe(el));
}
