/**
 * BharatVerse — Ambient Museum Soundscape & Web Speech Narration Engine
 * Synthesizes meditative tanpura harmonics & bronze bell chimes using Web Audio API.
 * Provides synchronized voice narration calibrated per listener age persona using Web Speech API.
 */

class AudioExperience {
  constructor() {
    this.audioCtx = null;
    this.ambientGain = null;
    this.isAmbientPlaying = false;
    this.isMuted = false;
    this.droneOscillators = [];
    this.bellTimer = null;

    // Web Speech API
    this.synth = window.speechSynthesis || null;
    this.currentUtterance = null;
    this.isNarrating = false;
    this.onSentenceHighlight = null;
    this.onNarrationEnd = null;

    this.bindControls();
  }

  initAudioContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
        this.ambientGain = this.audioCtx.createGain();
        this.ambientGain.gain.setValueAtTime(0.04, this.audioCtx.currentTime);
        this.ambientGain.connect(this.audioCtx.destination);
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  toggleAmbientSound() {
    this.initAudioContext();
    if (!this.audioCtx) return false;

    if (this.isAmbientPlaying) {
      this.stopAmbientSound();
      return false;
    } else {
      this.startAmbientSound();
      return true;
    }
  }

  startAmbientSound() {
    if (this.isAmbientPlaying || !this.audioCtx) return;
    this.isAmbientPlaying = true;

    // Synthesize Indian Tanpura harmonic drone (Sa - Pa - Sa' fundamental frequencies)
    // Root: C# (approx 138.59 Hz), Pa (207.65 Hz), Sa' (277.18 Hz)
    const freqs = [138.59, 207.65, 277.18, 69.3];
    this.droneOscillators = [];

    freqs.forEach((freq, idx) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      // Soft triangle and sine waves for smooth organic warmth
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      // Low pass filter to mimic resonant wooden gourd resonance
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450 + idx * 80, this.audioCtx.currentTime);

      const baseVolume = idx === 0 ? 0.05 : 0.03;
      gain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(baseVolume, this.audioCtx.currentTime + 3.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);

      osc.start();
      this.droneOscillators.push({ osc, gain });
    });

    // Schedule periodic soft temple bell chimes
    this.scheduleTempleBell();
  }

  stopAmbientSound() {
    if (!this.isAmbientPlaying) return;
    this.isAmbientPlaying = false;

    if (this.droneOscillators.length && this.audioCtx) {
      this.droneOscillators.forEach(({ osc, gain }) => {
        try {
          gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 1.2);
          setTimeout(() => {
            try { osc.stop(); } catch(e) {}
          }, 1300);
        } catch (e) {}
      });
      this.droneOscillators = [];
    }

    if (this.bellTimer) {
      clearTimeout(this.bellTimer);
      this.bellTimer = null;
    }
  }

  playTempleBell(frequency = 880) {
    if (!this.audioCtx || this.isMuted) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, now);

      // Bell decay curve
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

      osc.connect(gain);
      gain.connect(this.ambientGain || this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 3.6);
    } catch(e) {}
  }

  playChimeEffect(type = 'success') {
    this.initAudioContext();
    if (!this.audioCtx) return;

    const notes = type === 'success' ? [523.25, 659.25, 783.99, 1046.50] : [392.00, 523.25, 659.25];
    notes.forEach((note, index) => {
      setTimeout(() => {
        this.playTempleBell(note);
      }, index * 120);
    });
  }

  scheduleTempleBell() {
    if (!this.isAmbientPlaying) return;
    const interval = Math.random() * 12000 + 9000; // Bell chimes every 9-21 seconds
    this.bellTimer = setTimeout(() => {
      if (this.isAmbientPlaying) {
        const bellNotes = [587.33, 659.25, 880, 1174.66]; // D, E, A, D'
        const chosenNote = bellNotes[Math.floor(Math.random() * bellNotes.length)];
        this.playTempleBell(chosenNote);
        this.scheduleTempleBell();
      }
    }, interval);
  }

  /* ========================================================================
     WEB SPEECH API NARRATION (Voice adapted to listener age)
     ======================================================================== */
  narrateStory(text, personaConfig = {}, onBoundary = null, onEnd = null) {
    if (!this.synth) {
      console.warn('Speech synthesis not supported on this browser.');
      return false;
    }

    this.stopNarration();

    // Clean markdown formatting characters and list bullets
    const cleanText = text
      .replace(/^\s*-\s+/gm, '')
      .replace(/[*_#`]/g, '')
      .trim();
    this.currentUtterance = new SpeechSynthesisUtterance(cleanText);

    // Persona-calibrated acoustics
    this.currentUtterance.pitch = personaConfig.audioPitch || 1.0;
    this.currentUtterance.rate = personaConfig.audioRate || 1.0;

    // Pick best available English voice
    const voices = this.synth.getVoices();
    const preferredVoice = voices.find(v => 
      v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.name.includes('India') || v.name.includes('Natural')
    ) || voices.find(v => v.lang.startsWith('en')) || voices[0];

    if (preferredVoice) {
      this.currentUtterance.voice = preferredVoice;
    }

    this.currentUtterance.onboundary = (event) => {
      if (onBoundary && event.name === 'word') {
        onBoundary(event.charIndex);
      }
    };

    this.currentUtterance.onend = () => {
      this.isNarrating = false;
      if (onEnd) onEnd();
    };

    this.currentUtterance.onerror = () => {
      this.isNarrating = false;
      if (onEnd) onEnd();
    };

    this.isNarrating = true;
    this.synth.speak(this.currentUtterance);
    return true;
  }

  pauseNarration() {
    if (this.synth && this.isNarrating) {
      this.synth.pause();
    }
  }

  resumeNarration() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  stopNarration() {
    if (this.currentUtterance) {
      this.currentUtterance.onend = null;
      this.currentUtterance.onerror = null;
      this.currentUtterance.onboundary = null;
      this.currentUtterance = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
    this.isNarrating = false;
  }

  bindControls() {
    // Keep synth voices loaded
    if (this.synth && this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => {
        this.synth.getVoices();
      };
    }
  }
}

window.AudioExperience = new AudioExperience();
