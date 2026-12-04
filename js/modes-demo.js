/**
 * BharatVerse — Story Modes Innovation Transformer
 * Demonstrates: "The historical facts never change. Only storytelling changes."
 * Compares Toddler, Teen, Adult, and Research modes across multiple case studies
 * with lexical metrics & live morphing.
 */

const STORY_MODES_DATA = {
  konarkSundial: {
    topic: 'The Astronomical Sundial Wheels of Konark (1250 CE)',
    immutableFact: '24 stone wheels carved in 1250 CE serve as functioning solar sundials measuring time through shadows.',
    modes: {
      toddler: {
        name: 'Toddler Mode',
        age: 'Age 3–6',
        styleTags: ['Magical', 'Simple Words', 'Short Sentences'],
        lexile: 'Grade 1 (180L)',
        vocabScore: '12%',
        sentenceLength: '6 words',
        content: 'Look at the giant stone wheel! The sun shines up high. The sun casts a shadow. Tick-tock goes the stone clock! It tells when to play. It tells when to nap. The stone horses smile!'
      },
      teen: {
        name: 'Teen Mode',
        age: 'Age 13–18',
        styleTags: ['Documentary', 'Engaging Hook', 'Real Context'],
        lexile: 'Grade 9 (980L)',
        vocabScore: '68%',
        sentenceLength: '17 words',
        content: 'Centuries before atomic clocks or smartwatches, coastal Odisha engineers built an unhackable solar timepiece out of solid khondalite stone. The 24 carved wheels at Konark aren’t just eye-candy; each wheel has 8 major spokes and 8 minor spokes. By tracking the shadow across beaded stone markers along the rim, ancient astronomers calculated local time down to three minutes flat.'
      },
      adult: {
        name: 'Adult Mode',
        age: 'Age 18+',
        styleTags: ['Deep Context', 'Timeline & Symbolism', 'Philosophy'],
        lexile: 'Grade 12 (1240L)',
        vocabScore: '84%',
        sentenceLength: '24 words',
        content: 'Commissioned circa 1250 CE by King Narasimhadeva I of the Eastern Ganga dynasty, the Konark temple conceives the cosmos as a colossal solar chariot. The twenty-four wheels symbolize the twenty-four fortnights (pakshas) of the Hindu solar calendar. The central axle acts as a gnomon, casting precise shadows that divide the daylight period into four praharas, synthesising profound theological devotion with rigorous observational trigonometry.'
      },
      research: {
        name: 'Research Mode',
        age: 'Academic / Archival',
        styleTags: ['Epigraphy', 'Chronology', 'Citations & Ratios'],
        lexile: 'University / Postgrad (1480L)',
        vocabScore: '96%',
        sentenceLength: '32 words',
        content: 'Epigraphical records from the Madala Panji chronicles identify Sutradhara Bisu Maharana as principal architect of the Surya Deula. Petrographic analysis reveals khondalite garnet-bearing schist utilized for sundial gnomon calibration, orienting the axis at an azimuth of 90° east to capture solstitial dawn rays. Radial spoke angles (22.5° subdivisions) correlate directly with the Surya Siddhanta division of time into 60 nadikas per solar day.'
      }
    }
  },
  navratriRhythm: {
    topic: 'Navratri: The Nine Nights & Garbha Deep Cosmic Rhythm',
    immutableFact: 'Navratri spans nine lunar nights aligned with seasonal equinoxes, uniting Devi Mahatmya cosmology with regional Garba, Golu, and Durga Puja traditions.',
    modes: {
      toddler: {
        name: 'Toddler Mode',
        age: 'Age 3–6',
        styleTags: ['Magical', 'Simple Words', 'Short Sentences'],
        lexile: 'Grade 1 (190L)',
        vocabScore: '14%',
        sentenceLength: '7 words',
        content: 'Nine starry nights are here! A warm clay lamp glows in the middle. Friends hold hands and dance in a big happy circle. Clap, spin, and tap the wooden sticks! Every night shines with a bright new color and gentle joy.'
      },
      teen: {
        name: 'Teen Mode',
        age: 'Age 13–18',
        styleTags: ['Documentary', 'Cultural Lens', 'Real Context'],
        lexile: 'Grade 9 (960L)',
        vocabScore: '65%',
        sentenceLength: '18 words',
        content: 'Synced with the autumn equinox, Navratri turns the shift of seasons into a nine-night festival of rhythm and resilience. In Gujarat, dancers orbit a perforated clay pot holding an inner flame—the Garbha Deep—representing life circling an unbroken cosmic core. Meanwhile, Kolkata builds museum-grade art pavilions for Durga Puja and South Indian homes curate tiered Bommai Golu storytelling displays.'
      },
      adult: {
        name: 'Adult Mode',
        age: 'Age 18+',
        styleTags: ['Anthropology', 'Symbolism', 'Regional Mosaic'],
        lexile: 'Grade 12 (1220L)',
        vocabScore: '82%',
        sentenceLength: '25 words',
        content: 'Rooted in the 5th-century Devi Mahatmya of the Markandeya Purana, Navratri frames the defeat of Mahishasura as the triumph of disciplined clarity over undisciplined inertia. Across India’s diverse eco-zones, the same sacred calendar blossoms into distinct civic rituals: concentric Garba in Gujarat, UNESCO-recognized sculptural pandals in Bengal, and ancestral Bommai Golu tableaux across Tamil and Kannada households.'
      },
      research: {
        name: 'Research Mode',
        age: 'Academic / Archival',
        styleTags: ['Philology', 'Iconography', 'Ethnography'],
        lexile: 'University / Postgrad (1460L)',
        vocabScore: '95%',
        sentenceLength: '31 words',
        content: 'Textual stratification places the Devi Mahatmya (ca. 400–550 CE) as the canonical codification of Shakta soteriology, corroborated iconographically by 7th-century Pallava rock-cut Mahishasuramardini panels at Mamallapuram. Ethnographically, the Navadurgas cycle illustrates the Great-and-Little Traditions continuum: autumnal kharif harvest observances (Ghatasthapana) integrated seamlessly with Tantric yantra geometry and calendrical lunar tithi reckoning.'
      }
    }
  },
  ashokaEdicts: {
    topic: 'Ashoka’s Rock & Pillar Edicts (268–232 BCE)',
    immutableFact: 'Emperor Ashoka inscribed public moral edicts in Prakrit across rocks and monolithic sandstone pillars after the Kalinga War (261 BCE).',
    modes: {
      toddler: {
        name: 'Toddler Mode',
        age: 'Age 3–6',
        styleTags: ['Magical', 'Simple Words', 'Short Sentences'],
        lexile: 'Grade 1 (200L)',
        vocabScore: '15%',
        sentenceLength: '7 words',
        content: 'Long ago, a powerful king felt very sad after a big battle. He promised to be kind forever! He asked stone carvers to write kind messages on giant rocks and tall pillars. The rocks told everyone to plant shady trees and care for animals!'
      },
      teen: {
        name: 'Teen Mode',
        age: 'Age 13–18',
        styleTags: ['Documentary', 'Geo-Politics', 'Human Story'],
        lexile: 'Grade 9 (1010L)',
        vocabScore: '70%',
        sentenceLength: '19 words',
        content: 'In 261 BCE, Mauryan Emperor Ashoka won a brutal war in Kalinga—and then stunned the ancient world by publicly regretting his own victory on stone billboards. Instead of royal boasts, his Rock and Pillar Edicts used everyday Prakrit rather than elite Sanskrit so ordinary travelers could read laws about wildlife protection, hospital networks, and respecting rival faiths.'
      },
      adult: {
        name: 'Adult Mode',
        age: 'Age 18+',
        styleTags: ['Statecraft', 'Epigraphy', 'Ethical Governance'],
        lexile: 'Grade 12 (1280L)',
        vocabScore: '86%',
        sentenceLength: '26 words',
        content: 'Following the devastation of Kalinga around 261 BCE, Ashoka Maurya transformed imperial propaganda into an unprecedented civic charter of Dhamma. Engraved across boulders from Girnar to Dhauli and polished Chunar sandstone pillars, the edicts articulate religious pluralism (Rock Edict XII), botanical medicine, and judicial restraint—written in local Brahmi, Kharoshthi, Greek, and Aramaic scripts to address a vast multicultural empire.'
      },
      research: {
        name: 'Research Mode',
        age: 'Academic / Archival',
        styleTags: ['Epigraphy', 'Numismatics', 'Paleography'],
        lexile: 'University / Postgrad (1510L)',
        vocabScore: '97%',
        sentenceLength: '34 words',
        content: 'Deciphered in 1837 by James Prinsep via comparative Brahmi paleography, the Major and Minor Rock Edicts designate the Mauryan sovereign as Devanampiya Piyadassi—cross-referenced to Ashoka through the 1915 Maski inscription. Major Rock Edict XIII documents approximately 100,000 Kalinga war casualties and enumerates diplomatic dhamma-vijaya missions to Hellenistic polities including Antiochus II, Ptolemy II, and Antigonus Gonatas.'
      }
    }
  }
};

class StoryModesTransformer {
  constructor() {
    this.currentMode = 'teen';
    this.activeTopicKey = 'konarkSundial';
    this.autoCycleTimer = null;
    this.fadeTimeout = null;
    this.isAutoCycling = false;

    this.init();
  }

  init() {
    this.bindButtons();
    this.render(false);
  }

  bindButtons() {
    const buttons = document.querySelectorAll('.mode-tab-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        if (mode) {
          this.setMode(mode);
        }
      });
    });

    const topicPills = document.querySelectorAll('.modes-topic-pill[data-modes-topic]');
    topicPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const topicKey = pill.getAttribute('data-modes-topic');
        if (topicKey) {
          this.setTopic(topicKey);
        }
      });
    });

    const topicSelect = document.getElementById('modes-topic-select');
    if (topicSelect) {
      topicSelect.addEventListener('change', (e) => {
        this.setTopic(e.target.value);
      });
    }

    const cycleBtn = document.getElementById('modes-cycle-btn');
    if (cycleBtn) {
      cycleBtn.addEventListener('click', () => {
        this.toggleAutoCycle();
      });
    }
  }

  setTopic(topicKey) {
    if (!STORY_MODES_DATA[topicKey]) return;
    this.activeTopicKey = topicKey;

    document.querySelectorAll('.modes-topic-pill[data-modes-topic]').forEach(pill => {
      if (pill.getAttribute('data-modes-topic') === topicKey) {
        pill.classList.add('bg-amber-400', 'text-slate-950', 'font-bold', 'border-amber-400', 'shadow-lg', 'shadow-amber-400/20');
        pill.classList.remove('bg-slate-900/60', 'text-slate-300', 'border-amber-500/30');
      } else {
        pill.classList.remove('bg-amber-400', 'text-slate-950', 'font-bold', 'border-amber-400', 'shadow-lg', 'shadow-amber-400/20');
        pill.classList.add('bg-slate-900/60', 'text-slate-300', 'border-amber-500/30');
      }
    });

    const topicSelect = document.getElementById('modes-topic-select');
    if (topicSelect && topicSelect.value !== topicKey) {
      topicSelect.value = topicKey;
    }

    if (window.AudioExperience) {
      window.AudioExperience.playTempleBell(740);
    }

    this.render(true);
  }

  setMode(mode) {
    this.currentMode = mode;

    // Update button states
    document.querySelectorAll('.mode-tab-btn').forEach(btn => {
      if (btn.getAttribute('data-mode') === mode) {
        btn.classList.add('bg-amber-400', 'text-slate-950', 'font-bold', 'shadow-lg', 'shadow-amber-400/20');
        btn.classList.remove('text-slate-300', 'bg-slate-900/60', 'hover:bg-slate-800');
      } else {
        btn.classList.remove('bg-amber-400', 'text-slate-950', 'font-bold', 'shadow-lg', 'shadow-amber-400/20');
        btn.classList.add('text-slate-300', 'bg-slate-900/60', 'hover:bg-slate-800');
      }
    });

    // Sound chime
    if (window.AudioExperience) {
      window.AudioExperience.playTempleBell(880);
    }

    this.render(true);
  }

  toggleAutoCycle() {
    const btn = document.getElementById('modes-cycle-btn');
    const modes = ['toddler', 'teen', 'adult', 'research'];

    if (this.isAutoCycling) {
      clearInterval(this.autoCycleTimer);
      this.autoCycleTimer = null;
      this.isAutoCycling = false;
      if (btn) btn.innerHTML = `<span>▶ Auto-Morph Demonstration</span>`;
    } else {
      this.isAutoCycling = true;
      if (btn) btn.innerHTML = `<span>⏹ Stop Demonstration</span>`;

      let currentIdx = modes.indexOf(this.currentMode);
      this.autoCycleTimer = setInterval(() => {
        currentIdx = (currentIdx + 1) % modes.length;
        this.setMode(modes[currentIdx]);
      }, 3500);
    }
  }

  render(animate = true) {
    const topicData = STORY_MODES_DATA[this.activeTopicKey];
    if (!topicData) return;

    const modeData = topicData.modes[this.currentMode];
    if (!modeData) return;

    const topicTitle = document.getElementById('modes-topic-title');
    const immutableFact = document.getElementById('modes-immutable-fact');
    const textContainer = document.getElementById('mode-display-text');
    const modeBadge = document.getElementById('mode-display-badge');
    const modeAge = document.getElementById('mode-display-age');
    const modeLexile = document.getElementById('metric-lexile');
    const modeVocab = document.getElementById('metric-vocab');
    const modeSentence = document.getElementById('metric-sentence');

    if (topicTitle) topicTitle.textContent = topicData.topic;
    if (immutableFact) immutableFact.textContent = topicData.immutableFact;
    if (modeBadge) modeBadge.textContent = modeData.name;
    if (modeAge) modeAge.textContent = modeData.age;
    if (modeLexile) modeLexile.textContent = modeData.lexile;
    if (modeVocab) modeVocab.textContent = modeData.vocabScore;
    if (modeSentence) modeSentence.textContent = modeData.sentenceLength;

    if (textContainer) {
      if (this.fadeTimeout) {
        clearTimeout(this.fadeTimeout);
        this.fadeTimeout = null;
      }

      if (!animate) {
        textContainer.textContent = modeData.content;
        textContainer.style.opacity = '1';
        textContainer.style.transform = 'translateY(0)';
        return;
      }

      textContainer.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
      textContainer.style.opacity = '0';
      textContainer.style.transform = 'translateY(8px)';

      this.fadeTimeout = setTimeout(() => {
        this.fadeTimeout = null;
        textContainer.textContent = modeData.content;
        textContainer.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        textContainer.style.opacity = '1';
        textContainer.style.transform = 'translateY(0)';
      }, 150);
    }
  }
}

window.StoryModesTransformer = StoryModesTransformer;
