/**
 * BharatVerse — AI Story Experience Engine (Luxury Upgrade)
 * Features safe markdown formatting during typewriter & instant rendering,
 * dynamic topic selector, narration reset, typewriter replay,
 * 3D Myth vs Fact flip card, and fixed-viewport golden quiz confetti.
 */

class StoryEngine {
  constructor() {
    this.currentPersona = 'teenExplorer';
    this.currentStoryId = 'navratri';
    this.typewriterTimer = null;
    this.pageTurnTimer = null;
    this.isTyping = false;
    this.quizAnswers = {};
    this.quizScore = 0;
    this.typeSpeed = 12; // Base milliseconds per character
    this.confettiParticles = [];
    this.confettiRaf = null;

    this.init();
  }

  init() {
    this.populateTopicSelector();
    this.bindPersonaCards();
    this.bindStoryControls();
    this.bindFlipCard();

    if (window.BHARAT_STORIES && !window.BHARAT_STORIES[this.currentStoryId]) {
      const firstKey = Object.keys(window.BHARAT_STORIES)[0];
      if (firstKey) this.currentStoryId = firstKey;
    }

    this.loadStory(this.currentStoryId, false);
  }

  formatCategoryLabel(category) {
    const labels = {
      festivals: 'Festivals',
      monuments: 'Monuments',
      traditions: 'Traditions',
      figures: 'Historical Figures',
      folktales: 'Folk Tales',
      hidden: 'Hidden India',
      crafts: 'Art & Handicrafts'
    };
    return labels[category] || (category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Archive');
  }

  populateTopicSelector() {
    const selector = document.getElementById('story-topic-select');
    if (!selector || !window.BHARAT_STORIES) return;

    const stories = Object.values(window.BHARAT_STORIES);
    if (!stories.length) return;

    selector.innerHTML = '';
    stories.forEach(story => {
      const option = document.createElement('option');
      option.value = story.id;
      const icon = story.illustration ? `${story.illustration} ` : '';
      const shortTitle = story.title.includes(':') ? story.title.split(':')[0].trim() : story.title;
      const catLabel = this.formatCategoryLabel(story.category);
      option.textContent = `${icon}${shortTitle} (${catLabel})`;
      selector.appendChild(option);
    });

    if (window.BHARAT_STORIES[this.currentStoryId]) {
      selector.value = this.currentStoryId;
    }
  }

  escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  formatInlineMarkdown(text) {
    const escaped = this.escapeHtml(text);
    return escaped
      .replace(/\*\*([^\n]+?)\*\*/g, '<strong class="font-semibold text-amber-200">$1</strong>')
      .replace(/\*([^*\n]+?)\*/g, '<em class="italic text-amber-100">$1</em>');
  }

  buildFormattedBlocks(fullText) {
    const blocks = String(fullText || '')
      .split(/\n{2,}/)
      .map(b => b.trim())
      .filter(Boolean);

    const elements = [];
    const temp = document.createElement('div');

    blocks.forEach(block => {
      const lines = block.split('\n');
      let listItems = [];
      let paraLines = [];

      const flushParagraph = () => {
        if (!paraLines.length) return;
        const p = document.createElement('p');
        p.className = 'mb-5 leading-[1.9] font-editorial text-base md:text-lg text-slate-200 tracking-normal';
        p.innerHTML = this.formatInlineMarkdown(paraLines.join(' '));
        elements.push(p);
        paraLines = [];
      };

      const flushList = () => {
        if (!listItems.length) return;
        const ul = document.createElement('ul');
        ul.className = 'mb-5 pl-6 list-disc space-y-2 font-editorial text-base md:text-lg text-slate-200 leading-[1.85]';
        listItems.forEach(itemText => {
          const li = document.createElement('li');
          li.className = 'marker:text-amber-400';
          li.innerHTML = this.formatInlineMarkdown(itemText);
          ul.appendChild(li);
        });
        elements.push(ul);
        listItems = [];
      };

      lines.forEach(line => {
        const listMatch = line.match(/^\s*-\s+(.*)$/);
        if (listMatch) {
          flushParagraph();
          listItems.push(listMatch[1].trim());
        } else if (line.trim()) {
          flushList();
          paraLines.push(line.trim());
        }
      });

      flushParagraph();
      flushList();
    });

    // Ensure elements aren't orphaned inside temp
    temp.textContent = '';
    return elements;
  }

  resetVoiceButton() {
    const voiceBtn = document.getElementById('story-voice-btn');
    if (!voiceBtn) return;
    voiceBtn.innerHTML = `
      <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clip-rule="evenodd"></path></svg>
      <span>Listen Aloud</span>
    `;
  }

  stopActiveNarration() {
    if (window.AudioExperience) {
      window.AudioExperience.stopNarration();
    }
    this.resetVoiceButton();
  }

  bindPersonaCards() {
    const cards = document.querySelectorAll('.listener-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const persona = card.getAttribute('data-persona');
        if (persona) {
          this.setPersona(persona);
        }
      });
    });
  }

  setPersona(personaKey) {
    this.currentPersona = personaKey;

    document.querySelectorAll('.listener-card').forEach(card => {
      if (card.getAttribute('data-persona') === personaKey) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    if (window.AudioExperience) {
      window.AudioExperience.playTempleBell(659.25);
    }

    this.renderCurrentNarrative(true);

    if (window.Gamification) {
      window.Gamification.recordPersonaSwitch(personaKey);
    }
  }

  loadStory(storyId, animatePageTurn = true) {
    if (!window.BHARAT_STORIES || !window.BHARAT_STORIES[storyId]) return;

    if (this.pageTurnTimer) {
      clearTimeout(this.pageTurnTimer);
      this.pageTurnTimer = null;
    }

    this.stopTypewriter();
    this.stopActiveNarration();

    this.currentStoryId = storyId;
    const story = window.BHARAT_STORIES[storyId];

    // Manuscript 3D Page Turn Animation
    const storyCard = document.getElementById('story-main-folio');
    if (storyCard && animatePageTurn) {
      storyCard.classList.add('manuscript-turning');
      this.pageTurnTimer = setTimeout(() => {
        this.pageTurnTimer = null;
        this.updateStoryMeta(story);
        this.renderCurrentNarrative(true);
        this.renderMythVsFact(story.mythVsFact);
        this.renderDidYouKnow(story.didYouKnow);
        this.renderQuiz(story.quiz);
        storyCard.classList.remove('manuscript-turning');
      }, 350);
    } else {
      this.updateStoryMeta(story);
      this.renderCurrentNarrative(false);
      this.renderMythVsFact(story.mythVsFact);
      this.renderDidYouKnow(story.didYouKnow);
      this.renderQuiz(story.quiz);
    }

    const selector = document.getElementById('story-topic-select');
    if (selector && selector.value !== storyId) {
      selector.value = storyId;
    }

    if (animatePageTurn && window.Gamification && story.category) {
      window.Gamification.recordCategoryExplore(story.category);
    }
  }

  updateStoryMeta(story) {
    const titleEl = document.getElementById('story-title');
    const regionEl = document.getElementById('story-region');
    const readTimeEl = document.getElementById('story-read-time');
    const moodEl = document.getElementById('story-mood');
    const iconEl = document.getElementById('story-illustration');

    if (titleEl) titleEl.textContent = story.title;
    if (regionEl) regionEl.textContent = story.region;
    if (readTimeEl) readTimeEl.textContent = story.readingTime;
    if (moodEl) moodEl.textContent = story.mood;
    if (iconEl) iconEl.textContent = story.illustration;
  }

  renderCurrentNarrative(animate = true) {
    const story = window.BHARAT_STORIES[this.currentStoryId];
    if (!story) return;

    const narrativeData = story.narratives[this.currentPersona];
    const personaBadge = document.getElementById('story-persona-badge');
    const lexileBadge = document.getElementById('story-lexile-badge');

    if (personaBadge) {
      const personaLabels = {
        littleExplorer: '🌟 Little Explorer (Age 4–7)',
        curiousKid: '🧭 Curious Kid (Age 8–12)',
        teenExplorer: '⚡ Teen Explorer (Age 13–18)',
        historyEnthusiast: '🏛️ History Enthusiast (Age 18+)'
      };
      personaBadge.textContent = personaLabels[this.currentPersona] || 'AI Adapted Narrative';
    }

    if (lexileBadge && narrativeData) {
      lexileBadge.textContent = narrativeData.lexile;
    }

    const container = document.getElementById('story-typewriter-content');
    if (!container || !narrativeData) return;

    this.stopTypewriter();
    this.stopActiveNarration();

    // Reset progress bar
    this.updateProgress(0);

    if (animate) {
      this.runTypewriter(container, narrativeData.content);
    } else {
      this.instantDisplay(container, narrativeData.content);
    }
  }

  updateProgress(percent) {
    const fill = document.getElementById('story-progress-bar-fill');
    const text = document.getElementById('story-progress-percentage');
    const clamped = Math.min(Math.max(percent, 0), 100);
    if (fill) fill.style.width = `${clamped}%`;
    if (text) text.textContent = `${Math.round(clamped)}%`;
  }

  runTypewriter(container, fullText) {
    this.isTyping = true;
    container.innerHTML = '';
    container.classList.add('typing-cursor');

    const blockElements = this.buildFormattedBlocks(fullText);
    const steps = [];

    blockElements.forEach((blockEl, blockIdx) => {
      const walker = document.createTreeWalker(blockEl, NodeFilter.SHOW_TEXT, null);
      let textNode;
      while ((textNode = walker.nextNode())) {
        const nodeText = textNode.nodeValue || '';
        if (!nodeText) continue;
        textNode.nodeValue = '';
        const liEl = textNode.parentElement ? textNode.parentElement.closest('li') : null;
        if (liEl) liEl.style.display = 'none';
        steps.push({
          blockIdx,
          blockEl,
          liEl,
          node: textNode,
          text: nodeText
        });
      }
    });

    const totalChars = steps.reduce((sum, s) => sum + s.text.length, 0);
    if (totalChars === 0) {
      this.isTyping = false;
      container.classList.remove('typing-cursor');
      this.updateProgress(100);
      return;
    }

    let stepIdx = 0;
    let charIdx = 0;
    let charsTyped = 0;
    let lastBlockIdx = -1;

    const step = () => {
      if (!this.isTyping) return;

      if (stepIdx < steps.length) {
        const current = steps[stepIdx];

        if (current.blockIdx !== lastBlockIdx) {
          container.appendChild(current.blockEl);
          lastBlockIdx = current.blockIdx;
        }
        if (current.liEl && current.liEl.style.display === 'none') {
          current.liEl.style.display = '';
        }

        if (charIdx < current.text.length) {
          current.node.nodeValue += current.text[charIdx];
          charIdx++;
          charsTyped++;
          this.updateProgress((charsTyped / totalChars) * 100);
          this.typewriterTimer = setTimeout(step, this.typeSpeed);
        } else {
          const prevBlock = current.blockIdx;
          stepIdx++;
          charIdx = 0;
          const nextBlock = stepIdx < steps.length ? steps[stepIdx].blockIdx : prevBlock;
          const delay = nextBlock !== prevBlock ? 90 : this.typeSpeed;
          this.typewriterTimer = setTimeout(step, delay);
        }
      } else {
        this.isTyping = false;
        container.classList.remove('typing-cursor');
        this.updateProgress(100);
      }
    };

    step();
  }

  instantDisplay(container, fullText) {
    container.classList.remove('typing-cursor');
    container.innerHTML = '';
    const blockElements = this.buildFormattedBlocks(fullText);
    blockElements.forEach(el => container.appendChild(el));
    this.updateProgress(100);
  }

  instantComplete() {
    this.stopTypewriter();
    const story = window.BHARAT_STORIES[this.currentStoryId];
    if (!story) return;

    const narrativeData = story.narratives[this.currentPersona];
    const container = document.getElementById('story-typewriter-content');
    if (container && narrativeData) {
      this.instantDisplay(container, narrativeData.content);
    }
  }

  stopTypewriter() {
    this.isTyping = false;
    if (this.typewriterTimer) {
      clearTimeout(this.typewriterTimer);
      this.typewriterTimer = null;
    }
  }

  bindStoryControls() {
    const topicSelect = document.getElementById('story-topic-select');
    if (topicSelect) {
      topicSelect.addEventListener('change', (e) => {
        this.loadStory(e.target.value, true);
      });
    }

    const skipBtn = document.getElementById('story-skip-typewriter');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        this.instantComplete();
      });
    }

    const replayBtn = document.getElementById('story-replay-typewriter');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        this.renderCurrentNarrative(true);
      });
    }

    const voiceBtn = document.getElementById('story-voice-btn');
    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        if (!window.AudioExperience) return;

        if (window.AudioExperience.isNarrating) {
          this.stopActiveNarration();
        } else {
          const story = window.BHARAT_STORIES[this.currentStoryId];
          if (!story) return;
          const narrative = story.narratives[this.currentPersona];
          voiceBtn.innerHTML = `
            <svg class="w-4 h-4 text-amber-400 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
            <span>Narrating...</span>
          `;
          window.AudioExperience.narrateStory(narrative.content, narrative, null, () => {
            this.resetVoiceButton();
          });
        }
      });
    }
  }

  /* ========================================================================
     MYTH VS FACT (3D Flip Card)
     ======================================================================== */
  bindFlipCard() {
    const flipCard = document.getElementById('myth-flip-card');
    if (flipCard) {
      flipCard.addEventListener('click', () => {
        flipCard.classList.toggle('is-flipped');
        if (window.Gamification) {
          window.Gamification.recordMythFlip();
        }
      });
    }
  }

  renderMythVsFact(data) {
    if (!data) return;
    const mythText = document.getElementById('myth-text');
    const factText = document.getElementById('fact-text');
    const explanationText = document.getElementById('fact-explanation');
    const flipCard = document.getElementById('myth-flip-card');

    if (flipCard) flipCard.classList.remove('is-flipped');
    if (mythText) mythText.innerHTML = this.formatInlineMarkdown(data.myth);
    if (factText) factText.innerHTML = this.formatInlineMarkdown(data.fact);
    if (explanationText) explanationText.innerHTML = this.formatInlineMarkdown(data.explanation);
  }

  /* ========================================================================
     DID YOU KNOW?
     ======================================================================== */
  renderDidYouKnow(factText) {
    const el = document.getElementById('did-you-know-text');
    if (el && factText) {
      el.innerHTML = this.formatInlineMarkdown(factText);
    }
  }

  /* ========================================================================
     QUICK QUIZ (3 Questions with Fixed-Viewport Golden Confetti Burst)
     ======================================================================== */
  renderQuiz(questions) {
    const container = document.getElementById('quiz-questions-container');
    const scoreContainer = document.getElementById('quiz-score-container');
    if (!container || !questions) return;

    this.quizAnswers = {};
    this.quizScore = 0;
    if (scoreContainer) scoreContainer.classList.add('hidden');

    container.innerHTML = questions.map((q, qIndex) => `
      <div class="p-4 rounded-xl bg-slate-900/75 border border-amber-500/20 quiz-item" data-q-index="${qIndex}">
        <div class="text-[10px] font-bold text-amber-400 tracking-widest uppercase mb-1.5 flex items-center justify-between">
          <span>Question ${qIndex + 1} of ${questions.length}</span>
          <span class="text-slate-500">Mastery Quest</span>
        </div>
        <div class="text-white font-medium text-sm mb-3 font-sans">${this.formatInlineMarkdown(q.question)}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${q.options.map((opt, optIndex) => `
            <button class="quiz-option-btn text-left p-2.5 rounded-lg text-xs border border-slate-700/80 bg-slate-800/50 hover:border-amber-400 text-slate-200 transition-all"
              data-q-idx="${qIndex}" data-opt-idx="${optIndex}">
              ${this.formatInlineMarkdown(opt)}
            </button>
          `).join('')}
        </div>
        <div class="quiz-feedback mt-2.5 text-xs hidden p-2.5 rounded-lg leading-relaxed font-sans"></div>
      </div>
    `).join('');

    this.bindQuizOptions(questions);
  }

  bindQuizOptions(questions) {
    const buttons = document.querySelectorAll('.quiz-option-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const qIdx = parseInt(btn.getAttribute('data-q-idx'), 10);
        const optIdx = parseInt(btn.getAttribute('data-opt-idx'), 10);

        if (this.quizAnswers[qIdx] !== undefined) return;

        this.quizAnswers[qIdx] = optIdx;
        const q = questions[qIdx];
        const isCorrect = (optIdx === q.correctIndex);

        const card = btn.closest('.quiz-item');
        const feedback = card.querySelector('.quiz-feedback');
        const formattedExplanation = this.formatInlineMarkdown(q.explanation);

        if (isCorrect) {
          this.quizScore++;
          btn.classList.add('bg-emerald-600/40', 'border-emerald-400', 'text-emerald-200');
          if (feedback) {
            feedback.innerHTML = `<span class="text-emerald-400 font-bold">✓ Masterfully Answered!</span> ${formattedExplanation}`;
            feedback.className = 'quiz-feedback mt-2.5 text-xs p-2.5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-200';
            feedback.classList.remove('hidden');
          }
          if (window.AudioExperience) {
            window.AudioExperience.playChimeEffect('success');
          }

          const rect = btn.getBoundingClientRect();
          const burstX = e.clientX || (rect.left + rect.width / 2);
          const burstY = e.clientY || (rect.top + rect.height / 2);
          this.triggerQuizConfetti(burstX, burstY);
        } else {
          btn.classList.add('bg-red-600/40', 'border-red-400', 'text-red-200');
          const correctBtn = card.querySelector(`[data-opt-idx="${q.correctIndex}"]`);
          if (correctBtn) correctBtn.classList.add('bg-emerald-600/30', 'border-emerald-400', 'text-emerald-200');
          if (feedback) {
            feedback.innerHTML = `<span class="text-red-400 font-bold">✗ Not quite.</span> ${formattedExplanation}`;
            feedback.className = 'quiz-feedback mt-2.5 text-xs p-2.5 rounded-lg bg-red-950/70 border border-red-500/40 text-red-200';
            feedback.classList.remove('hidden');
          }
        }

        if (Object.keys(this.quizAnswers).length === questions.length) {
          this.showQuizResult(questions.length);
        }
      });
    });
  }

  getConfettiCanvas() {
    let overlay = document.getElementById('quiz-confetti-overlay');
    if (!overlay) {
      overlay = document.createElement('canvas');
      overlay.id = 'quiz-confetti-overlay';
      overlay.style.position = 'fixed';
      overlay.style.inset = '0';
      overlay.style.width = '100vw';
      overlay.style.height = '100vh';
      overlay.style.pointerEvents = 'none';
      overlay.style.zIndex = '9999';
      document.body.appendChild(overlay);
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    if (overlay.width !== Math.floor(width * dpr) || overlay.height !== Math.floor(height * dpr)) {
      overlay.width = Math.floor(width * dpr);
      overlay.height = Math.floor(height * dpr);
    }
    const ctx = overlay.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { overlay, ctx, width, height };
  }

  triggerQuizConfetti(x, y) {
    const originX = typeof x === 'number' && x > 0 ? x : window.innerWidth / 2;
    const originY = typeof y === 'number' && y > 0 ? y : window.innerHeight / 2;
    const colors = ['#D4AF37', '#FFF6D6', '#F59E0B', '#00E5FF', '#FF9933', '#34D399'];

    for (let i = 0; i < 48; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = Math.random() * 7 + 2.5;
      this.confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: Math.random() * 5 + 3,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        isRibbon: i % 3 !== 0,
        color: colors[i % colors.length]
      });
    }

    if (!this.confettiRaf) {
      this.animateQuizConfetti();
    }
  }

  animateQuizConfetti() {
    const { overlay, ctx, width, height } = this.getConfettiCanvas();
    ctx.clearRect(0, 0, width, height);

    for (let i = this.confettiParticles.length - 1; i >= 0; i--) {
      const p = this.confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16; // gentle gravity
      p.vx *= 0.985;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.confettiParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;

      if (p.isRibbon) {
        ctx.fillRect(-p.size, -p.size * 0.4, p.size * 2, p.size * 0.8);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (this.confettiParticles.length > 0) {
      this.confettiRaf = requestAnimationFrame(() => this.animateQuizConfetti());
    } else {
      this.confettiRaf = null;
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
    }
  }

  showQuizResult(total) {
    const scoreContainer = document.getElementById('quiz-score-container');
    const scoreText = document.getElementById('quiz-score-text');
    const scoreSub = document.getElementById('quiz-score-sub');

    if (!scoreContainer) return;
    scoreContainer.classList.remove('hidden');

    if (scoreText) {
      scoreText.textContent = `${this.quizScore} / ${total} Correct`;
    }

    if (scoreSub) {
      if (this.quizScore === total) {
        scoreSub.textContent = '🌟 Perfect Heritage Scholar! You have mastered this cultural legacy!';
      } else if (this.quizScore >= 2) {
        scoreSub.textContent = '👏 Great Explorer! You have a keen eye for cultural wisdom.';
      } else {
        scoreSub.textContent = '📖 Good Journey! Re-read the story to uncover deeper secrets.';
      }
    }

    if (window.Gamification) {
      window.Gamification.recordQuizCompletion(this.quizScore, total);
    }
  }
}

window.StoryEngine = StoryEngine;
