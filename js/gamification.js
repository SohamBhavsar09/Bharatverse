/**
 * BharatVerse — Gamification & Trophy Cabinet (Luxury Upgrade)
 * Apple Accession Card Badge Popups with Haptic Chime & Gold Sheen.
 */

class GamificationSystem {
  constructor() {
    this.badges = {
      'temple-explorer': {
        id: 'temple-explorer',
        title: 'Temple Explorer',
        icon: '🏛️',
        accessionNo: 'ASI-MED-042',
        description: 'Examined three architectural wonders and subterranean monuments.',
        unlocked: false,
        criteria: 'Explore monuments in the map or story library.'
      },
      'festival-expert': {
        id: 'festival-expert',
        title: 'Festival Expert',
        icon: '🪔',
        accessionNo: 'ASI-MED-019',
        description: 'Completed a cultural quiz with a high score.',
        unlocked: false,
        criteria: 'Complete the 3-question cultural quiz in the AI Story experience.'
      },
      'culture-guardian': {
        id: 'culture-guardian',
        title: 'Culture Guardian',
        icon: '🎨',
        accessionNo: 'ASI-MED-077',
        description: 'Discovered ancient living traditions and handcraft heritages.',
        unlocked: false,
        criteria: 'Read about Indian traditions like Namaste or Patola weaving.'
      },
      'story-collector': {
        id: 'story-collector',
        title: 'Story Collector',
        icon: '📜',
        accessionNo: 'ASI-MED-008',
        description: 'Listened to stories across multiple generations and personas.',
        unlocked: false,
        criteria: 'Switch between at least 2 listener age groups.'
      },
      'history-detective': {
        id: 'history-detective',
        title: 'History Detective',
        icon: '🔍',
        accessionNo: 'ASI-MED-053',
        description: 'Uncovered the historical truth behind popular cultural myths.',
        unlocked: false,
        criteria: 'Flip the 3D Myth vs Fact card.'
      },
      'bharat-explorer': {
        id: 'bharat-explorer',
        title: 'Bharat Explorer',
        icon: '🇮🇳',
        accessionNo: 'ASI-MED-001',
        description: 'Journeyed across 5 or more Indian states on the interactive map.',
        unlocked: false,
        criteria: 'Visit 5 different states on the interactive map.'
      },
      'forgotten-custodian': {
        id: 'forgotten-custodian',
        title: 'Secret Heritage Custodian',
        icon: '🗝️',
        accessionNo: 'ASI-MED-999',
        description: 'Discovered the hidden secret archive of The Forgotten Stories.',
        unlocked: false,
        criteria: 'Secret Easter Egg: Click the BharatVerse logo 5 times.'
      },
      'craft-virtuoso': {
        id: 'craft-virtuoso',
        title: 'Heritage Artisan',
        icon: '🏺',
        accessionNo: 'ASI-MED-108',
        description: "Explored India's folk tales, hidden wonders, or traditional crafts.",
        unlocked: false,
        criteria: 'Read a Folk Tales, Hidden India, or Art & Handicrafts story.'
      }
    };

    this.stats = {
      statesVisited: 1,
      quizzesPassed: 0,
      mythsFlipped: 0,
      personasUsed: new Set(['teenExplorer']),
      easterEggFound: false
    };

    this.celebrationQueue = [];
    this.isShowingCelebration = false;
    this.celebrationTimer = null;
    this.celebrationGapTimer = null;

    this.loadState();
    this.renderCabinet();
  }

  loadState() {
    try {
      const saved = localStorage.getItem('bharatverse_badges');
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(parsed).forEach(k => {
          if (this.badges[k]) {
            this.badges[k].unlocked = parsed[k];
          }
        });
      }
    } catch (e) {
      console.warn('LocalStorage unavailable');
    }
  }

  saveState() {
    try {
      const state = {};
      Object.keys(this.badges).forEach(k => {
        state[k] = this.badges[k].unlocked;
      });
      localStorage.setItem('bharatverse_badges', JSON.stringify(state));
    } catch (e) {}
  }

  unlockBadge(badgeId) {
    const badge = this.badges[badgeId];
    if (!badge || badge.unlocked) return;

    badge.unlocked = true;
    this.saveState();
    this.renderCabinet();

    this.showUnlockCelebration(badge);

    if (window.AudioExperience) {
      window.AudioExperience.playChimeEffect('success');
    }
  }

  recordStateVisit(stateId, count) {
    this.stats.statesVisited = count;
    if (count >= 3) {
      this.unlockBadge('temple-explorer');
    }
    if (count >= 5) {
      this.unlockBadge('bharat-explorer');
    }
  }

  recordQuizCompletion(score, total) {
    if (score >= 2) {
      this.stats.quizzesPassed++;
      this.unlockBadge('festival-expert');
    }
  }

  recordMythFlip() {
    this.stats.mythsFlipped++;
    this.unlockBadge('history-detective');
  }

  recordPersonaSwitch(personaKey) {
    this.stats.personasUsed.add(personaKey);
    if (this.stats.personasUsed.size >= 2) {
      this.unlockBadge('story-collector');
    }
  }

  recordSecretUnlock() {
    this.stats.easterEggFound = true;
    this.unlockBadge('forgotten-custodian');
    this.unlockBadge('culture-guardian');
  }

  recordCategoryExplore(category) {
    if (category === 'folktales' || category === 'hidden' || category === 'crafts') {
      this.unlockBadge('craft-virtuoso');
    } else if (category === 'traditions') {
      this.unlockBadge('culture-guardian');
    }
  }

  renderCabinet() {
    const container = document.getElementById('trophy-cabinet-grid');
    const progressBar = document.getElementById('badges-progress-bar');
    const progressCount = document.getElementById('badges-progress-count');

    const total = Object.keys(this.badges).length;
    const unlockedCount = Object.values(this.badges).filter(b => b.unlocked).length;
    const percentage = Math.round((unlockedCount / total) * 100);

    if (progressBar) progressBar.style.width = `${percentage}%`;
    if (progressCount) progressCount.textContent = `${unlockedCount} / ${total} Unlocked (${percentage}%)`;

    if (!container) return;

    container.innerHTML = Object.values(this.badges).map(badge => `
      <div class="mandala-card-wrapper trophy-badge relative group p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
        badge.unlocked
          ? 'bg-gradient-to-b from-amber-950/30 via-slate-900/80 to-slate-950 border-amber-500/50 shadow-xl shadow-amber-500/10'
          : 'bg-slate-950/40 border-slate-800/80 locked'
      }" data-badge-id="${badge.id}">
        
        <!-- Subtle Mandala Corner Accent -->
        <svg class="mandala-corner mandala-top-left" viewBox="0 0 24 24" fill="none">
          <path d="M0,0 L16,0 C16,8 8,16 0,16 Z" fill="rgba(212,175,55,0.4)"/>
          <circle cx="5" cy="5" r="2" fill="#D4AF37"/>
        </svg>
        <svg class="mandala-corner mandala-bottom-right" viewBox="0 0 24 24" fill="none">
          <path d="M0,0 L16,0 C16,8 8,16 0,16 Z" fill="rgba(212,175,55,0.4)"/>
          <circle cx="5" cy="5" r="2" fill="#D4AF37"/>
        </svg>

        <!-- Top Status Indicator -->
        <div class="flex items-center justify-between mb-4">
          <span class="text-[9px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full ${
            badge.unlocked
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'bg-slate-800 text-slate-500'
          }">
            ${badge.unlocked ? 'Accession Verified' : 'Locked'}
          </span>
          <span class="text-[10px] text-slate-500 font-mono tracking-wider">
            ${badge.accessionNo}
          </span>
        </div>

        <!-- 3D Gold Medallion Icon -->
        <div class="w-16 h-16 mx-auto my-3 rounded-full flex items-center justify-center text-3xl transition-transform duration-300 group-hover:scale-110 p-3 ${
          badge.unlocked
            ? 'bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 shadow-2xl shadow-amber-500/40 border-2 border-amber-200'
            : 'bg-slate-800/70 border border-slate-700 text-slate-600'
        }">
          ${badge.icon}
        </div>

        <!-- Title & Info -->
        <div class="text-center mt-3">
          <h4 class="font-royal text-sm md:text-base font-bold ${badge.unlocked ? 'gold-gradient-text' : 'text-slate-500'}">
            ${badge.title}
          </h4>
          <p class="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
            ${badge.unlocked ? badge.description : badge.criteria}
          </p>
        </div>
      </div>
    `).join('');
  }

  showUnlockCelebration(badge) {
    if (!badge) return;
    this.celebrationQueue.push(badge);
    if (!this.isShowingCelebration) {
      this.processCelebrationQueue();
    }
  }

  processCelebrationQueue() {
    if (this.celebrationQueue.length === 0) {
      this.isShowingCelebration = false;
      return;
    }

    const celebrationModal = document.getElementById('badge-celebration-modal');
    if (!celebrationModal) {
      this.celebrationQueue = [];
      this.isShowingCelebration = false;
      return;
    }

    this.isShowingCelebration = true;
    const badge = this.celebrationQueue.shift();

    const badgeIcon = document.getElementById('celebration-badge-icon');
    const badgeTitle = document.getElementById('celebration-badge-title');
    const badgeDesc = document.getElementById('celebration-badge-desc');
    const accessionNo = document.getElementById('celebration-accession-no');

    if (badgeIcon) badgeIcon.textContent = badge.icon;
    if (badgeTitle) badgeTitle.textContent = badge.title;
    if (badgeDesc) badgeDesc.textContent = badge.description;
    if (accessionNo) accessionNo.textContent = badge.accessionNo;

    celebrationModal.classList.remove('hidden');
    celebrationModal.classList.add('flex');

    clearTimeout(this.celebrationTimer);
    this.celebrationTimer = setTimeout(() => {
      this.closeCelebration();
    }, 4500);
  }

  closeCelebration() {
    clearTimeout(this.celebrationTimer);
    clearTimeout(this.celebrationGapTimer);
    this.celebrationTimer = null;

    const celebrationModal = document.getElementById('badge-celebration-modal');
    if (celebrationModal) {
      celebrationModal.classList.add('hidden');
      celebrationModal.classList.remove('flex');
    }

    if (this.celebrationQueue.length > 0) {
      this.celebrationGapTimer = setTimeout(() => {
        this.processCelebrationQueue();
      }, 320);
    } else {
      this.isShowingCelebration = false;
    }
  }
}

window.Gamification = new GamificationSystem();
