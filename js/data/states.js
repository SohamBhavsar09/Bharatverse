/**
 * BharatVerse — Indian States & Heritage Dataset
 * Curated for interactive map exploration and state-based story cards.
 */

window.BHARAT_STATES = {
  gujarat: {
    id: 'gujarat',
    name: 'Gujarat',
    region: 'Western India',
    capital: 'Gandhinagar',
    tagline: 'Land of Legends & Lionhearted Artisans',
    coordinates: { x: 200, y: 480 },
    monument: {
      name: 'Modhera Sun Temple & Rani ki Vav',
      era: '11th Century CE (Solanki Dynasty)',
      highlight: 'Engineered so the first ray of the rising sun on equinox days illuminated the golden jewel on Surya’s crown.'
    },
    festival: {
      name: 'Navratri & Uttarayan',
      highlight: 'The world’s longest dance festival with 9 nights of ecstatic Garba circles under the autumn moon.'
    },
    tradition: {
      name: 'Patola Double Ikat & Rogan Art',
      highlight: 'Silk textiles so intricately dyed that front and back are identical; colors never fade for 300 years.'
    },
    hiddenStory: {
      title: 'The Subterranean Inverted Cathedral',
      text: 'Unlike temples that reach toward heaven, Rani ki Vav descends seven levels into the earth. Built by Queen Udayamati as an act of devotion and water conservation, it holds over 800 celestial sculptures.'
    },
    color: '#FF9933',
    featuredStoryId: 'navratri'
  },
  rajasthan: {
    id: 'rajasthan',
    name: 'Rajasthan',
    region: 'North-Western India',
    capital: 'Jaipur',
    tagline: 'The Realm of Valour, Fortresses & Desert Melodies',
    coordinates: { x: 250, y: 380 },
    monument: {
      name: 'Chittorgarh & Mehrangarh Fort',
      era: '7th–15th Century CE',
      highlight: 'Fortress walls rising like geological mountains, preserving royal court acoustics and cannon foundries.'
    },
    festival: {
      name: 'Pushkar Fair & Teej',
      highlight: 'Vibrant camel caravans, folk Kalbelia dancers, and sacred desert lake holy dips.'
    },
    tradition: {
      name: 'Kathputli Puppetry & Blue Pottery',
      highlight: 'Ancestral oral histories chanted by Bhat balladeers through handmade mango-wood marionettes.'
    },
    hiddenStory: {
      title: 'The Whispering Stepwells of Abhaneri',
      text: 'Chand Baori possesses 3,500 narrow steps carved in geometric perfection down 13 stories, staying 5-6 degrees cooler than the scorching Thar Desert above.'
    },
    color: '#D4AF37',
    featuredStoryId: 'ranilakshmibai'
  },
  tamilnadu: {
    id: 'tamilnadu',
    name: 'Tamil Nadu',
    region: 'Southern India',
    capital: 'Chennai',
    tagline: 'Cradle of Classical Dravidian Architecture & Sangam Poetry',
    coordinates: { x: 380, y: 780 },
    monument: {
      name: 'Brihadisvara & Meenakshi Amman Temple',
      era: '1010 CE (Chola Empire)',
      highlight: 'The 80-tonne monolithic granite cupola at Thanjavur was raised without cranes using a 6-km inclined ramp.'
    },
    festival: {
      name: 'Pongal & Margazhi Music Season',
      highlight: 'Four-day harvest festival boiling over sweet jaggery milk in clay pots to honor the Sun God.'
    },
    tradition: {
      name: 'Bharatanatyam & Tanjore Gold Paintings',
      highlight: 'Natya Shastra movement sacred grammar accompanied by 22-karat gold leaf bas-relief icons.'
    },
    hiddenStory: {
      title: 'The Musical Pillars of Nellaiappar',
      text: 'Chiseled from a single granite boulder, clusters of slender stone pillars emit distinct musical notes (Sa, Re, Ga, Ma) when gently tapped.'
    },
    color: '#00E5FF',
    featuredStoryId: 'cholabronze'
  },
  karnataka: {
    id: 'karnataka',
    name: 'Karnataka',
    region: 'South-Western India',
    capital: 'Bengaluru',
    tagline: 'Where Ancient Stone Carvings Meet Silicon Innovations',
    coordinates: { x: 320, y: 710 },
    monument: {
      name: 'Hampi Vijayanagara Ruins',
      era: '14th–16th Century CE',
      highlight: 'A golden metropolis described by Persian ambassadors as one of the wealthiest cities in the Renaissance world.'
    },
    festival: {
      name: 'Mysuru Dasara & Kambala',
      highlight: 'A 400-year-old royal procession carrying Goddess Chamundeshwari atop a gold-bedecked elephant.'
    },
    tradition: {
      name: 'Yakshagana & Channapatna Wooden Toys',
      highlight: 'Vibrant mythic theater with towering headdresses, and organic vegetable-lacquered ivory wood craftsmanship.'
    },
    hiddenStory: {
      title: 'The Stone Chariot of Vittala',
      text: 'Carved with such architectural genius that its stone wheels could originally revolve around their granite axles.'
    },
    color: '#10B981',
    featuredStoryId: 'hampiruins'
  },
  assam: {
    id: 'assam',
    name: 'Assam',
    region: 'North-Eastern India',
    capital: 'Dispur',
    tagline: 'Land of the Red River, Golden Silk & Blue Hills',
    coordinates: { x: 670, y: 390 },
    monument: {
      name: 'Kamakhya Temple & Rang Ghar',
      era: '8th–17th Century CE (Ahom Kingdom)',
      highlight: 'Rang Ghar is one of Asia’s oldest two-storied royal amphitheaters, built using unique rice-paste and egg mortar.'
    },
    festival: {
      name: 'Rongali Bihu',
      highlight: 'Celebrating the vernal equinox with the hypnotic tempo of Dhol drums and buffalo-horn Pepa horns.'
    },
    tradition: {
      name: 'Muga Golden Silk & Majuli Mask Making',
      highlight: 'Wild silk found nowhere else on earth that grows more lustrous with every wash.'
    },
    hiddenStory: {
      title: 'Majuli: The Floating Isle of Monasteries',
      text: 'The world’s largest river island on the mighty Brahmaputra, preserving 500-year-old Vaishnavite Satras and bamboo mask craftsmanship.'
    },
    color: '#00E5FF',
    featuredStoryId: 'bihu'
  },
  kashmir: {
    id: 'kashmir',
    name: 'Jammu & Kashmir / Ladakh',
    region: 'Northern Trans-Himalayas',
    capital: 'Srinagar / Leh',
    tagline: 'Paradise of Sufi Mystic Poetry & Glacial Heights',
    coordinates: { x: 260, y: 160 },
    monument: {
      name: 'Martand Sun Temple & Thiksey Monastery',
      era: '8th Century CE (Karkota Dynasty)',
      highlight: 'A fusion of Gandharan, Gupta, and Greco-Roman architecture perched against snow-capped peaks.'
    },
    festival: {
      name: 'Hemis Festival & Shikara Carnival',
      highlight: 'Sacred Cham masked dances reenacting the victory of wisdom over spiritual ego.'
    },
    tradition: {
      name: 'Pashmina Weaving & Kashmiri Papier-mâché',
      highlight: 'Hand-spun Changthangi goat wool so ethereal that a six-foot shawl glides seamlessly through a wedding ring.'
    },
    hiddenStory: {
      title: 'The Floating Botanical Gardens of Dal Lake',
      text: 'Centuries-old Radh gardens built from interwoven reed roots float on water, cultivating heirloom Nadru (lotus stem) crops without soil.'
    },
    color: '#38BDF8',
    featuredStoryId: 'pashmina'
  },
  maharashtra: {
    id: 'maharashtra',
    name: 'Maharashtra',
    region: 'Western Deccan',
    capital: 'Mumbai',
    tagline: 'Gateway of Chhatrapati Shivaji’s Sea Forts & Basalt Caves',
    coordinates: { x: 280, y: 560 },
    monument: {
      name: 'Ajanta & Ellora Caves (Kailasa Temple)',
      era: '2nd BCE–8th CE (Rashtrakuta Dynasty)',
      highlight: 'The Kailasa Temple is the largest monolithic rock excavation on earth, carved top-down by removing 200,000 tons of rock.'
    },
    festival: {
      name: 'Ganesh Chaturthi',
      highlight: '10 days of public unity, Dhol Tasha drum ensembles, and artistic immersion introduced by Lokmanya Tilak.'
    },
    tradition: {
      name: 'Paithani Sarees & Warli Tribal Art',
      highlight: 'Ancient folk geomantic paintings using rice flour paste documenting agricultural cycles on mud walls.'
    },
    hiddenStory: {
      title: 'Murud-Janjira: The Unconquered Sea Citadel',
      text: 'Surrounded by crashing Arabian Sea tides on all sides, this impregnable island fortress resisted repeated sieges from Dutch, English, and Portuguese armadas.'
    },
    color: '#FF7722',
    featuredStoryId: 'kailasa'
  },
  odisha: {
    id: 'odisha',
    name: 'Odisha',
    region: 'Eastern Coast',
    capital: 'Bhubaneswar',
    tagline: 'Sanctuary of Sun Worshippers & Ancient Maritime Kalinga',
    coordinates: { x: 480, y: 550 },
    monument: {
      name: 'Konark Sun Temple',
      era: '1250 CE (Eastern Ganga Dynasty)',
      highlight: 'Engineered as a monumental cosmic stone chariot with 24 carved wheels that serve as accurate solar sundials down to the minute.'
    },
    festival: {
      name: 'Ratha Yatra of Puri',
      highlight: 'The celestial journey of Lord Jagannath on towering wooden chariots pulled by millions of barefoot devotees.'
    },
    tradition: {
      name: 'Pattachitra Painting & Odissi Dance',
      highlight: 'Scroll paintings rendered on palm leaves with conch shell white and lamp-black ink.'
    },
    hiddenStory: {
      title: 'The Legend of Dharmapada at Konark',
      text: 'When 1,200 master craftsmen could not fix the crowning lodestone on the temple spire, a 12-year-old prodigy placed it overnight to save the artisans’ honour.'
    },
    color: '#F59E0B',
    featuredStoryId: 'konark'
  },
  uttarpradesh: {
    id: 'uttarpradesh',
    name: 'Uttar Pradesh',
    region: 'Northern Plains',
    capital: 'Lucknow',
    tagline: 'Heartland of the Sacred Ganga & Epic Legacies',
    coordinates: { x: 380, y: 380 },
    monument: {
      name: 'Taj Mahal & Kashi Vishwanath',
      era: '17th Century / Antiquity',
      highlight: 'The Taj Mahal balances mathematical symmetry and pietre dure gemstone inlays; Kashi is one of the oldest continuously inhabited cities.'
    },
    festival: {
      name: 'Kumbh Mela & Dev Deepawali',
      highlight: 'The largest peaceful gathering of humanity on earth; Varanasi ghats illuminated by a million clay lamps.'
    },
    tradition: {
      name: 'Chikankari Embroidery & Banarasi Brocades',
      highlight: 'Delicate shadow-work needlecraft developed in royal Awadh courts and handwoven gold Zari silk looms.'
    },
    hiddenStory: {
      title: 'The Sunken Astronomical Secrets of Kashi Ghats',
      text: 'The 84 ghats of Varanasi correspond to astronomical constellations aligned with the northern solstice arc of the River Ganges.'
    },
    color: '#D4AF37',
    featuredStoryId: 'tajmahal'
  },
  punjab: {
    id: 'punjab',
    name: 'Punjab',
    region: 'North-Western Five Rivers',
    capital: 'Chandigarh',
    tagline: 'Land of Spiritual Chants, Golden Gurdwaras & Abundant Fields',
    coordinates: { x: 290, y: 280 },
    monument: {
      name: 'Sri Harmandir Sahib (Golden Temple)',
      era: '1589 CE (Guru Arjan Dev Ji)',
      highlight: 'Built lower than the surrounding ground level with doors open in all four directions, symbolizing radical universal equality.'
    },
    festival: {
      name: 'Baisakhi & Hola Mohalla',
      highlight: 'Vibrant harvest celebrations, martial Gatka displays, and the birth of the Khalsa brotherhood.'
    },
    tradition: {
      name: 'Phulkari Floral Embroidery & Langar',
      highlight: 'The world’s largest free community kitchen serving over 100,000 wholesome meals daily without distinction.'
    },
    hiddenStory: {
      title: 'The Engineering of the Amrit Sarovar',
      text: 'The sacred pool surrounding the Golden Temple is fed by an ancient natural spring engineered with self-cleaning underground currents centuries before modern hydro-filtration.'
    },
    color: '#FFB703',
    featuredStoryId: 'goldentemple'
  },
  kerala: {
    id: 'kerala',
    name: 'Kerala',
    region: 'South-Western Malabar Coast',
    capital: 'Thiruvananthapuram',
    tagline: 'God’s Own Country of Spice Ports & Ayurvedic Forest Healers',
    coordinates: { x: 330, y: 840 },
    monument: {
      name: 'Padmanabhaswamy Temple & Bekal Fort',
      era: '8th Century CE onwards',
      highlight: 'Home to the subterranean vaults preserving golden idols, ancient Roman aurei coins, and maritime treasures.'
    },
    festival: {
      name: 'Onam & Thrissur Pooram',
      highlight: 'Legend of benevolent King Mahabali returning to visit his people; grand snake boat races (Vallam Kali).'
    },
    tradition: {
      name: 'Kathakali Drama & Kalaripayattu Martial Art',
      highlight: 'The ancient mother of Asian martial arts dating back over 3,000 years, harnessing marma vital energy points.'
    },
    hiddenStory: {
      title: 'The Aranmula Metal Mirror Mystery',
      text: 'A secret copper-tin alloy polished by hand for days by a single family guild; unlike glass mirrors, it has zero secondary refraction.'
    },
    color: '#10B981',
    featuredStoryId: 'onam'
  },
  westbengal: {
    id: 'westbengal',
    name: 'West Bengal',
    region: 'Eastern Delta',
    capital: 'Kolkata',
    tagline: 'Epicenter of Renaissance Thought, Terracotta & Sacred Shakti',
    coordinates: { x: 530, y: 470 },
    monument: {
      name: 'Bishnupur Terracotta Temples & Victoria Memorial',
      era: '17th Century (Malla Kings)',
      highlight: 'In a delta devoid of stone quarries, artisans fired local alluvial clay into intricate Ramayana friezes.'
    },
    festival: {
      name: 'Durga Puja',
      highlight: 'UNESCO Intangible Cultural Heritage: an open-air public art installation city celebrating the descent of the Divine Mother.'
    },
    tradition: {
      name: 'Kantha Stitch & Dhunuchi Naach',
      highlight: 'Rhythmic ecstatic dance holding clay censers glowing with fragrant burning coconut husks and camphor.'
    },
    hiddenStory: {
      title: 'The Clay Sculptors of Kumartuli',
      text: 'For 300 years, artisans in this narrow riverside alley sculpt goddess idols from sacred Ganges silt mixed with straw and blessed soil from multiple community thresholds.'
    },
    color: '#EF4444',
    featuredStoryId: 'durgapuja'
  }
};
