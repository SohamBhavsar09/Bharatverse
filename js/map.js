/**
 * BharatVerse — Interactive India Map Component
 * Handles state selection, hover glows, and floating glass story cards.
 */

class IndiaMapController {
  constructor() {
    this.selectedState = 'gujarat';
    this.lastClosedStateId = null;
    this.collapseTimer = null;
    this.modal = document.getElementById('map-floating-card');
    this.visitedStates = new Set(['gujarat']);

    this.init();
  }

  init() {
    this.bindStateEvents();
    this.bindChipEvents();
    this.renderStateCard(this.selectedState);
  }

  bindStateEvents() {
    const stateElements = document.querySelectorAll('[data-state-id]');
    stateElements.forEach(elem => {
      const stateId = elem.getAttribute('data-state-id');

      elem.addEventListener('mouseenter', (e) => {
        this.highlightState(stateId, true);
        this.showTooltip(e, stateId);
      });

      elem.addEventListener('mousemove', (e) => {
        this.moveTooltip(e);
      });

      elem.addEventListener('mouseleave', () => {
        this.highlightState(stateId, false);
        this.hideTooltip();
      });

      elem.addEventListener('click', () => {
        this.selectState(stateId);
      });
    });
  }

  bindChipEvents() {
    const chips = document.querySelectorAll('.state-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        const stateId = chip.getAttribute('data-state');
        if (stateId) {
          this.selectState(stateId);
        }
      });
    });
  }

  selectState(stateId) {
    if (!window.BHARAT_STATES || !window.BHARAT_STATES[stateId]) return;

    if (this.collapseTimer) {
      clearTimeout(this.collapseTimer);
      this.collapseTimer = null;
    }

    this.selectedState = stateId;
    this.lastClosedStateId = null;
    this.visitedStates.add(stateId);

    // Audio chime
    if (window.AudioExperience) {
      window.AudioExperience.playTempleBell(783.99);
    }

    this.syncActiveIndicators(stateId);
    this.renderStateCard(stateId);

    // Check gamification badges
    if (window.Gamification) {
      window.Gamification.recordStateVisit(stateId, this.visitedStates.size);
    }
  }

  syncActiveIndicators(activeStateId) {
    // Update map active styling across all matching elements
    document.querySelectorAll('[data-state-id]').forEach(el => {
      el.style.filter = '';
      if (activeStateId && el.getAttribute('data-state-id') === activeStateId) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    // Update chips
    document.querySelectorAll('.state-chip').forEach(chip => {
      if (activeStateId && chip.getAttribute('data-state') === activeStateId) {
        chip.classList.add('bg-amber-500/20', 'border-amber-400', 'text-amber-300');
        chip.classList.remove('border-amber-500/30', 'text-slate-300');
      } else {
        chip.classList.remove('bg-amber-500/20', 'border-amber-400', 'text-amber-300');
        chip.classList.add('border-amber-500/30', 'text-slate-300');
      }
    });
  }

  highlightState(stateId, isHovered) {
    if (!stateId || stateId === this.selectedState) return;
    const elements = document.querySelectorAll(`[data-state-id="${stateId}"]`);
    elements.forEach(el => {
      el.style.filter = isHovered ? 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.8))' : '';
    });
  }

  showTooltip(e, stateId) {
    const tooltip = document.getElementById('map-tooltip');
    const state = window.BHARAT_STATES[stateId];
    if (!tooltip || !state) return;

    tooltip.innerHTML = `
      <div class="text-xs text-amber-400 font-semibold tracking-wider uppercase">${state.region}</div>
      <div class="text-sm font-bold text-white">${state.name}</div>
      <div class="text-xs text-slate-300 mt-0.5">${state.monument.name}</div>
    `;
    tooltip.classList.remove('hidden');
    this.moveTooltip(e);
  }

  moveTooltip(e) {
    const tooltip = document.getElementById('map-tooltip');
    if (!tooltip) return;
    const offset = 14;
    tooltip.style.left = `${e.pageX + offset}px`;
    tooltip.style.top = `${e.pageY + offset}px`;
  }

  hideTooltip() {
    const tooltip = document.getElementById('map-tooltip');
    if (tooltip) tooltip.classList.add('hidden');
  }

  renderStateCard(stateId) {
    const state = window.BHARAT_STATES[stateId];
    const card = document.getElementById('map-floating-card');
    if (!state || !card) return;

    card.innerHTML = `
      <div class="relative overflow-hidden p-6 md:p-8 rounded-2xl border border-amber-500/40 bg-slate-950/80 backdrop-blur-xl shadow-2xl shadow-black/80 transition-all duration-500">
        <!-- Ambient Top Accent Glow -->
        <div class="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-amber-500/20 via-cyan-500/10 to-transparent blur-3xl pointer-events-none"></div>

        <!-- Header -->
        <div class="flex items-start justify-between border-b border-amber-500/20 pb-4 mb-5">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 rounded-full uppercase">
                ${state.region}
              </span>
              <span class="text-xs text-amber-300/80 font-medium">Cap: ${state.capital}</span>
            </div>
            <h3 class="font-royal text-2xl md:text-3xl font-bold gold-gradient-text tracking-wide">${state.name}</h3>
            <p class="text-xs italic text-slate-400 mt-1 font-editorial">"${state.tagline}"</p>
          </div>
          <button id="close-map-card" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors" title="Close">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <!-- Content Grid -->
        <div class="space-y-4 text-sm">
          <!-- Monument -->
          <div class="p-3.5 rounded-xl bg-slate-900/60 border border-amber-500/20 hover:border-amber-500/40 transition-colors">
            <div class="flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-wider uppercase mb-1">
              <span>🏛️ Famous Monument</span>
              <span class="text-[10px] font-normal text-slate-400">• ${state.monument.era}</span>
            </div>
            <div class="text-white font-medium">${state.monument.name}</div>
            <div class="text-xs text-slate-300 mt-1 leading-relaxed">${state.monument.highlight}</div>
          </div>

          <!-- Festival & Tradition Split -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-slate-900/60 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
              <div class="text-cyan-400 font-semibold text-xs tracking-wider uppercase mb-1">🪔 Signature Festival</div>
              <div class="text-white font-medium text-xs">${state.festival.name}</div>
              <div class="text-[11px] text-slate-300 mt-1 leading-relaxed">${state.festival.highlight}</div>
            </div>

            <div class="p-3 rounded-xl bg-slate-900/60 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
              <div class="text-emerald-400 font-semibold text-xs tracking-wider uppercase mb-1">🎨 Living Tradition</div>
              <div class="text-white font-medium text-xs">${state.tradition.name}</div>
              <div class="text-[11px] text-slate-300 mt-1 leading-relaxed">${state.tradition.highlight}</div>
            </div>
          </div>

          <!-- Hidden Cultural Story -->
          <div class="p-3.5 rounded-xl bg-gradient-to-br from-amber-950/40 to-slate-900/80 border border-amber-500/30">
            <div class="flex items-center gap-2 text-amber-300 font-semibold text-xs tracking-wider uppercase mb-1">
              <span>✨ Hidden Story: ${state.hiddenStory.title}</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">${state.hiddenStory.text}</p>
          </div>
        </div>

        <!-- Action Footer -->
        <div class="mt-6 pt-4 border-t border-amber-500/20 flex flex-wrap items-center justify-between gap-3">
          <div class="text-[11px] text-slate-400 flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>AI Story Ready for ${state.name}</span>
          </div>

          <button id="listen-state-story" data-story-id="${state.featuredStoryId}" class="px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all flex items-center gap-2">
            <span>Experience AI Story</span>
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
          </button>
        </div>
      </div>
    `;

    card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0) scale(1)';

    // Bind inner button actions
    const closeBtn = card.querySelector('#close-map-card');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.collapseStateCard(stateId);
      });
    }

    const storyBtn = card.querySelector('#listen-state-story');
    if (storyBtn) {
      storyBtn.addEventListener('click', () => {
        const storyId = storyBtn.getAttribute('data-story-id');
        if (window.storyEngine && storyId) {
          window.storyEngine.loadStory(storyId);
          const storySection = document.getElementById('ai-story-section');
          if (storySection) {
            storySection.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }
  }

  collapseStateCard(stateId) {
    const card = document.getElementById('map-floating-card');
    const state = window.BHARAT_STATES && window.BHARAT_STATES[stateId];
    if (!card) return;

    this.lastClosedStateId = stateId;
    this.selectedState = null;
    this.syncActiveIndicators(null);

    card.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
    card.style.opacity = '0';
    card.style.transform = 'translateY(8px) scale(0.98)';

    clearTimeout(this.collapseTimer);
    this.collapseTimer = setTimeout(() => {
      const stateName = state ? state.name : 'Selected State';
      card.innerHTML = `
        <div class="p-6 md:p-8 rounded-2xl border border-amber-500/30 bg-slate-950/75 backdrop-blur-xl shadow-2xl text-center space-y-4">
          <div class="w-12 h-12 mx-auto rounded-full bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-xl">
            🗺️
          </div>
          <div>
            <div class="text-[10px] font-semibold uppercase tracking-widest text-amber-400/90 mb-1">Archive Card Minimized</div>
            <h4 class="font-royal text-lg font-bold text-white">Explore Another State Beacon</h4>
            <p class="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Tap any glowing pin on the map or choose a state chip above to inspect its monuments, festivals, and living traditions.
            </p>
          </div>
          <button id="reopen-map-card" class="px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 transition-all inline-flex items-center gap-2">
            <span>Reopen ${stateName} Archive</span>
          </button>
        </div>
      `;

      const reopenBtn = card.querySelector('#reopen-map-card');
      if (reopenBtn && this.lastClosedStateId) {
        const reopenId = this.lastClosedStateId;
        reopenBtn.addEventListener('click', () => {
          this.selectState(reopenId);
        });
      }

      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      });
    }, 220);
  }
}

window.IndiaMapController = IndiaMapController;
