// Raahtrips.com — Curated Odisha Destinations, Packages, Self-Drive Fleet & Custom Itinerary Engine Data

window.RAAH_DATA = {
  agency: {
    name: "Raahtrips",
    brandDisplay: "RAAH TRIPS",
    tagline: "Premium DMC of Odisha",
    domain: "www.raahtrips.com",
    phoneDisplay: "+91 97776 18819",
    phoneRaw: "919777618819",
    email: "support@raahtrips.com",
    address: "Sundarpada, Bhubaneswar, Odisha 751002",
    hours: "Mon – Sun • 7:00 AM – 10:00 PM IST",
    selfDriveHubs: ["Bhubaneswar", "Puri", "Konark", "Cuttack"]
  },

  hubPoints: {
    Bhubaneswar: [
      "Sundarpada HQ (Raahtrips Office)",
      "Biju Patnaik International Airport (BBI)",
      "Bhubaneswar Railway Station (Master Canteen)",
      "Patia / Jayadev Vihar Hub"
    ],
    Puri: [
      "Puri Railway Station",
      "Grand Road (Bada Danda) Point",
      "Golden Beach / Marine Drive Sector"
    ],
    Konark: [
      "Konark Sun Temple Main Chowk",
      "Chandrabhaga Sunrise Beach Point",
      "Puri–Konark Marine Drive Eco Hub"
    ],
    Cuttack: [
      "Badambadi Bus Terminus",
      "Cuttack Railway Station",
      "CDA Sector 6 / Link Road Hub"
    ]
  },

  destinations: [
    {
      id: "konark",
      name: "Konark",
      subtitle: "Poetry Carved in Stone",
      region: "Coastal Heritage Belt",
      category: "heritage",
      selfDriveHub: true,
      image: "assets/images/hero-konark.jpg",
      distanceFromBbsr: "65 km • 1.5 hrs",
      bestSeason: "Oct – Mar",
      idealDays: "1 – 2 Days",
      startingPrice: 4499,
      summary:
        "Home to the 13th-century UNESCO World Heritage Sun Temple, sculpted as a colossal stone chariot of Surya Deva, paired with the pristine golden arc of Chandrabhaga Beach.",
      highlights: [
        "Konark Sun Temple & Light-and-Sound Show",
        "Chandrabhaga Blue-Flag Sunrise Beach",
        "Ramchandi Temple & Kushabhadra Estuary",
        "Puri–Konark Marine Drive Coastal Forest",
        "ASI Archaeological Museum & Stone Craft Guilds"
      ],
      localFlavours: "Fresh coastal seafood grills, tender coconut along Marine Drive & Pipili applique souvenirs en route.",
      routeOrder: 2,
      itineraryDays: [
        {
          title: "Sun Temple Grandeur & Chandrabhaga Twilight",
          morning: "Drive the canopy-lined Puri–Konark Marine Drive; explore the 24 carved chariot wheels & Navagraha panels at Konark Sun Temple with an expert heritage storyteller.",
          afternoon: "Visit the ASI Konark Museum and stop at Ramchandi Temple where the Kushabhadra river meets the Bay of Bengal.",
          evening: "Walk the golden sands of Chandrabhaga Beach at sunset and witness the dramatic evening Light & Sound narrative on the temple ruins."
        }
      ]
    },
    {
      id: "puri",
      name: "Puri",
      subtitle: "The Sacred Coast & Golden Shore",
      region: "Coastal Heritage Belt",
      category: "coast",
      selfDriveHub: true,
      image: "assets/images/dest-puri.jpg",
      distanceFromBbsr: "60 km • 1.5 hrs",
      bestSeason: "Oct – Mar",
      idealDays: "2 – 3 Days",
      startingPrice: 5999,
      summary:
        "One of India's four sacred Char Dham shrines on the shores of the Bay of Bengal—blending timeless devotion at Shri Jagannath Temple, artisan heritage at Raghurajpur, and Chilika lagoon dolphins.",
      highlights: [
        "Shri Jagannath Temple Darshan & Ananda Bazaar",
        "Golden Blue Flag Beach Sunrise & Promenade",
        "Raghurajpur Pattachitra Heritage Artisan Village",
        "Chilika Lake (Satapada) Irrawaddy Dolphin Cruise",
        "Gundicha Temple & Narendra Pushkarini"
      ],
      localFlavours: "Authentic temple Abhada Mahaprasad, crispy Puri Khaja, Chhena Poda & fresh Chilika crabs.",
      routeOrder: 3,
      itineraryDays: [
        {
          title: "Jagannath Darshan & Raghurajpur Heritage Crafts",
          morning: "Early-morning guided visit to Shri Jagannath Temple (assisted entry protocol) followed by traditional Mahaprasad experience.",
          afternoon: "Excursion to Raghurajpur Heritage Crafts Village to watch master artisans paint palm-leaf Pattachitra scrolls and stone sculptures.",
          evening: "Unwind along Puri's Blue Flag Golden Beach promenade and explore Swargadwar artisan markets for Pattachitra and Khaja."
        },
        {
          title: "Chilika Lagoon & Satapada Dolphin Trail",
          morning: "Scenic drive along coastal backwaters to Satapada (Chilika Lake)—Asia's largest brackish water lagoon.",
          afternoon: "Private motorboat cruise to spot playful Irrawaddy dolphins, Rajhans Island sea-mouth sandbars, and migratory birds.",
          evening: "Return to Puri for a relaxed beachfront dinner and optional evening aarti walk along Grand Road."
        }
      ]
    },
    {
      id: "bhubaneswar",
      name: "Bhubaneswar",
      subtitle: "The Temple City of India",
      region: "Central Heritage Hub",
      category: "heritage",
      selfDriveHub: true,
      image: "assets/images/dest-bhubaneswar.jpg",
      distanceFromBbsr: "0 km • Base HQ",
      bestSeason: "Year-Round (Oct – Mar Peak)",
      idealDays: "1 – 2 Days",
      startingPrice: 4999,
      summary:
        "Raahtrips' home base and Odisha's lush cultural capital—where 7th-to-11th-century Kalinga temple spires stand beside ancient rock-cut Jain caves, Dhauli Peace Pagoda, and modern boulevard dining.",
      highlights: [
        "Lingaraj Temple & Bindusagar Sacred Precinct",
        "Mukteshwar Torana & Rajarani Sandstone Carvings",
        "Udayagiri & Khandagiri 2nd-Century BCE Jain Caves",
        "Dhauli Shanti Stupa & Kalinga War Edicts",
        "Nandankanan Zoological Park & White Tiger Safari"
      ],
      localFlavours: "Authentic Odia Pakhala platter, Temple Dalma, Pahala Rasagola & Ekamra Haat handloom crafts.",
      routeOrder: 1,
      itineraryDays: [
        {
          title: "Kalinga Architecture, Caves & Peace Pagoda",
          morning: "Old Town Heritage Trail covering Mukteshwar Temple's iconic stone arch, Rajarani Temple's sculpted sandstone, and Lingaraj Temple viewpoint.",
          afternoon: "Explore the 2nd-century BCE rock-cut chambers of Udayagiri & Khandagiri caves overlooking the city skyline.",
          evening: "Drive up to Dhauli Shanti Stupa at dusk for golden views across the Daya River and visit Ekamra Haat for Odisha Ikat silks."
        },
        {
          title: "Nandankanan Wildlife & Craft Trail",
          morning: "Morning safari inside Nandankanan Zoological Park—renowned for its white tigers, lion safari, and botanical lake.",
          afternoon: "Guided tour of the State Tribal Museum showcasing Odisha's 62 indigenous communities and art forms.",
          evening: "Savour piping-hot Pahala Rasagola and curated Odia thali dinner in Bhubaneswar."
        }
      ]
    },
    {
      id: "cuttack",
      name: "Cuttack",
      subtitle: "The Millennium Silver City",
      region: "Mahanadi Delta Hub",
      category: "heritage",
      selfDriveHub: true,
      image: "assets/images/dest-cuttack.jpg",
      distanceFromBbsr: "26 km • 45 mins",
      bestSeason: "Oct – Mar",
      idealDays: "1 Day",
      startingPrice: 3999,
      summary:
        "Bounded by the Mahanadi and Kathajodi rivers, Cuttack's 1,000-year legacy shines through intricate Tarakasi silver filigree workshops, Barabati Fort ramparts, and Odisha's most celebrated street food culture.",
      highlights: [
        "Barabati Fort Moat & Medieval Gateway",
        "Netaji Birthplace Museum (Janakinath Bhawan)",
        "Tarakasi Silver Filigree Artisan Lanes (Nayasarak)",
        "Dhabaleswar Island Temple & Suspension Bridge",
        "Maa Cuttack Chandi Shrine & Maritime Museum"
      ],
      localFlavours: "Legendary Cuttack Dahibara Aloodam, Thunka Puri, Chhena Jhili & fresh Kathajodi sunset snacks.",
      routeOrder: 0,
      itineraryDays: [
        {
          title: "Silver Filigree, Fort Ramparts & Mahanadi Island",
          morning: "Start with authentic Cuttack Dahibara Aloodam breakfast before touring Barabati Fort and the Odisha State Maritime Museum at Jobra.",
          afternoon: "Walk inside Janakinath Bhawan (Netaji Subhas Chandra Bose Birthplace Museum) and watch master silversmiths hand-twist Tarakasi filigree.",
          evening: "Cross the scenic Mahanadi foot-suspension bridge to Dhabaleswar Island Temple at sunset, followed by evening darshan at Maa Cuttack Chandi."
        }
      ]
    },
    {
      id: "daringbadi",
      name: "Daringbadi",
      subtitle: "The Kashmir of Odisha",
      region: "Kandhamal Eastern Ghats",
      category: "hills",
      selfDriveHub: false,
      image: "assets/images/dest-daringbadi.jpg",
      distanceFromBbsr: "250 km • 5.5 hrs",
      bestSeason: "Oct – Apr",
      idealDays: "2 – 3 Days",
      startingPrice: 7499,
      summary:
        "Perched at 3,000 ft in Kandhamal's mist-wrapped plateaus, Daringbadi surprises travelers with whispering pine avenues, organic coffee & pepper estates, winter frost, and cascading forest waterfalls.",
      highlights: [
        "Daringbadi Pine Forest & Hill View Sunset Park",
        "Midubanda & Putudi Forest Waterfalls",
        "Organic Coffee & Black Pepper Plantations",
        "Doluri River & Lovers' Paradise Gorge",
        "Belghar Eco-Camp & Kutia Kondh Heritage"
      ],
      localFlavours: "Kandhamal GI-tagged organic turmeric tea, hill honey, bamboo shoot curries & roasted local coffee.",
      routeOrder: 4,
      itineraryDays: [
        {
          title: "Pine Valleys, Coffee Estates & Hilltop Sunset",
          morning: "Scenic hill ascent from Bhubaneswar/Berhampur through winding Eastern Ghats hairpin bends into Daringbadi's cool pine plateau.",
          afternoon: "Stroll through aromatic Coffee & Black Pepper Gardens, Butterfly Garden, and the silent Pine Jungle trails.",
          evening: "Catch misty valley panoramas from Hill View Park and gather around a warm evening bonfire at your eco-resort."
        },
        {
          title: "Waterfalls, Doluri Gorge & Belghar Highlands",
          morning: "Trek down to Midubanda Waterfall nestled inside dense Sal groves and explore Lovers' Paradise rock streams along the Doluri river.",
          afternoon: "Optional drive toward Belghar Nature Camp overlooking misty tribal valleys and rolling bamboo forests.",
          evening: "Explore the local Kandhamal spice market for GI-certified Haldi (turmeric) and forest honey."
        }
      ]
    },
    {
      id: "koraput",
      name: "Koraput",
      subtitle: "Misty Peaks & Tribal Valleys",
      region: "Southern Eastern Ghats",
      category: "hills",
      selfDriveHub: false,
      image: "assets/images/dest-koraput.jpg",
      distanceFromBbsr: "490 km • Scenic Drive / Overnight Rail",
      bestSeason: "Sep – Mar",
      idealDays: "3 – 4 Days",
      startingPrice: 10999,
      summary:
        "Odisha's dramatic alpine frontier—home to Deomali (the state's highest summit above sea of clouds), thundering Duduma Waterfall, sacred Gupteswar limestone caves, and vibrant weekly tribal haats.",
      highlights: [
        "Deomali Peak Sunrise Above the Clouds (1,672m)",
        "Duduma Waterfall (175m) & Machkund Valley",
        "Sabara Srikhetra Jagannath Temple & Tribal Museum",
        "Gupteswar Sacred Limestone Cave Shrine",
        "Kolab Reservoir & Koraput Coffee Estates"
      ],
      localFlavours: "Single-origin Koraput Arabica Coffee, Ragi delicacies, bamboo chicken & tribal millet sweets.",
      routeOrder: 5,
      itineraryDays: [
        {
          title: "Deomali Cloud Summit & Kolab Waters",
          morning: "Pre-dawn drive up the winding ghats to Deomali Peak—watch golden sunrise illuminate an endless ocean of valley clouds.",
          afternoon: "Visit Sabara Srikhetra Temple and the Koraput Tribal Museum showcasing Desia Kondh, Bonda & Gadaba traditions.",
          evening: "Relax along tranquil Kolab Dam viewpoints with freshly brewed Koraput Arabica coffee."
        },
        {
          title: "Duduma Cascade & Gupteswar Limestone Caves",
          morning: "Full-day expedition to the 175-metre Duduma Waterfall crashing through lush Machkund gorges (and weekly tribal market if scheduled).",
          afternoon: "Journey through dense Sabari river forests to Gupteswar Cave Temple, revered for its colossal natural Shiva Lingam.",
          evening: "Return to Koraput/Jeypore hill retreat for local Odia & Desia highland cuisine."
        }
      ]
    },
    {
      id: "mayurbhanj",
      name: "Mayurbhanj",
      subtitle: "Untamed Wilderness & Royal Legacy",
      region: "Northern Biosphere & Heritage",
      category: "wildlife",
      selfDriveHub: false,
      image: "assets/images/dest-mayurbhanj.jpg",
      distanceFromBbsr: "265 km • 5.5 hrs",
      bestSeason: "Nov – May",
      idealDays: "2 – 3 Days",
      startingPrice: 8999,
      summary:
        "Explore Similipal Biosphere Reserve—one of India's grandest tiger & orchid sanctuaries—home to soaring Barehipani & Joranda waterfalls, royal Belgadia Palace heritage, and ancient Khiching temples.",
      highlights: [
        "Similipal National Park 4x4 Jungle Safari",
        "Barehipani (399m) & Joranda Plunging Waterfalls",
        "Belgadia Palace & Mayurbhanj Chhau Dance Legacy",
        "Devkund Forest Waterfall & Shakti Peetha",
        "Khiching Kichakeswari Chlorite Stone Temple"
      ],
      localFlavours: "Famous Baripada Mudhi Mansa (crispy puffed rice & slow-cooked mutton), Similipal wild forest honey & Sabai grass crafts.",
      routeOrder: 6,
      itineraryDays: [
        {
          title: "Similipal Jungle Safari & Barehipani Waterfall",
          morning: "Enter Similipal National Park via Pithabata or Jashipur gate with permitted 4x4 safari vehicle through towering Sal corridors.",
          afternoon: "Marvel at Barehipani Waterfall—one of India's tallest multi-tiered cascades—and the single-drop Joranda Falls deep inside the reserve.",
          evening: "Exit the sanctuary by sunset to your heritage eco-lodge near Baripada or Lulung river camp."
        },
        {
          title: "Royal Baripada, Devkund & Khiching Heritage",
          morning: "Visit the serene forested canyon and emerald plunge pool of Devkund Waterfall tucked into the eastern edge of Similipal.",
          afternoon: "Discover the exquisite dark chlorite carvings of Khiching Temple or experience Baripada's royal heritage & Chhau cultural legacy.",
          evening: "Taste authentic Baripada Mudhi Mansa before starting your comfortable return transfer."
        }
      ]
    }
  ],

  packages: [
    {
      id: "pkg-golden-triangle",
      title: "Odisha Golden Heritage Triangle",
      badge: "Bestseller",
      duration: "4 Days / 3 Nights",
      daysCount: 4,
      pricePerPerson: 11999,
      originalPrice: 14500,
      destinations: ["bhubaneswar", "konark", "puri"],
      routeText: "Bhubaneswar • Konark • Puri • Chilika",
      category: "Heritage & Coast",
      image: "assets/images/hero-konark.jpg",
      summary:
        "Experience the essential coastal soul of Odisha—from Bhubaneswar's ancient carved temples and Dhauli stupa to Konark's Sun Temple, Puri's Jagannath Shrine, and Chilika's wild dolphins.",
      inclusions: [
        "3 Nights Boutique 3★/4★ Stay with Breakfast",
        "Private AC Sedan/SUV with Local Driver",
        "Chilika Satapada Private Dolphin Boat",
        "Jagannath Temple Assisted Darshan Guidance",
        "All Tolls, Parking & State Permits"
      ],
      itinerary: [
        { day: "Day 1", title: "Bhubaneswar Temple Trail & Dhauli Sunset", detail: "Pickup from BBI Airport/Station. Visit Lingaraj, Mukteshwar, Udayagiri caves, and Dhauli Shanti Stupa at dusk." },
        { day: "Day 2", title: "Pipili, Konark Sun Temple & Marine Drive", detail: "Drive to Konark via Pipili applique village. Guided tour of Sun Temple, Chandrabhaga Beach & sunset Light Show; overnight in Puri." },
        { day: "Day 3", title: "Shri Jagannath Darshan & Chilika Dolphins", detail: "Morning temple visit & Mahaprasad. Excursion to Satapada (Chilika Lake) for Irrawaddy dolphin spotting & Raghurajpur craft village." },
        { day: "Day 4", title: "Golden Beach Morning & Drop at Bhubaneswar", detail: "Sunrise walk at Puri Blue Flag Beach, Khaja shopping, and smooth transfer back to Bhubaneswar." }
      ]
    },
    {
      id: "pkg-silver-coast",
      title: "Twin Cities & Coastal Odyssey",
      badge: "Cultural Deep-Dive",
      duration: "5 Days / 4 Nights",
      daysCount: 5,
      pricePerPerson: 14499,
      originalPrice: 17200,
      destinations: ["cuttack", "bhubaneswar", "konark", "puri"],
      routeText: "Cuttack • Bhubaneswar • Konark • Puri",
      category: "Heritage & Food",
      image: "assets/images/dest-cuttack.jpg",
      summary:
        "Pair Odisha's sacred coast with Cuttack's thousand-year silver filigree heritage, Barabati Fort, Dhabaleswar suspension bridge, and an unforgettable food & craft trail.",
      inclusions: [
        "4 Nights Handpicked Heritage Hotels + Breakfast",
        "Private AC Cab Across All 4 Hub Cities",
        "Cuttack Tarakasi Workshop & Street Food Walk",
        "Chilika Lagoon Cruise & Raghurajpur Artisan Tour",
        "24x7 Sundarpada Concierge Support"
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival Bhubaneswar & Nandankanan Safari", detail: "Airport/Station welcome, Nandankanan white tiger safari, and Tribal Museum orientation." },
        { day: "Day 2", title: "Cuttack Silver City & Dhabaleswar Island", detail: "Morning Dahibara trail, Barabati Fort, Netaji Museum, Tarakasi silver artisans, and sunset across Mahanadi suspension bridge." },
        { day: "Day 3", title: "Kalinga Temples to Konark Sun Chariot", detail: "Explore Mukteshwar, Dhauli Stupa, and afternoon Marine Drive cruise to Konark Sun Temple & Chandrabhaga." },
        { day: "Day 4", title: "Puri Jagannath, Raghurajpur & Chilika", detail: "Morning darshan, Pattachitra painters at Raghurajpur, and dolphin cruise at Satapada." },
        { day: "Day 5", title: "Coastal Leisure & Departure", detail: "Relaxed coastal morning at Golden Beach before Bhubaneswar Airport/Station drop." }
      ]
    },
    {
      id: "pkg-daringbadi-escape",
      title: "Kashmir of Odisha: Daringbadi Retreat",
      badge: "Hill Escape",
      duration: "3 Days / 2 Nights",
      daysCount: 3,
      pricePerPerson: 9499,
      originalPrice: 11800,
      destinations: ["bhubaneswar", "daringbadi"],
      routeText: "Bhubaneswar • Daringbadi Pine Forests • Waterfalls",
      category: "Hills & Nature",
      image: "assets/images/dest-daringbadi.jpg",
      summary:
        "Escape the coastal warmth into Kandhamal's mist-covered pine woods, aromatic coffee & black pepper plantations, hidden forest waterfalls, and cozy hillside eco-cottages.",
      inclusions: [
        "2 Nights Nature Resort / Hill Cottage + Breakfast & Dinner",
        "Private Chauffeur SUV from Bhubaneswar",
        "Bonfire & Kandhamal Organic Spice Tour",
        "Midubanda Waterfall & Hill View Entry Fees"
      ],
      itinerary: [
        { day: "Day 1", title: "Ghat Ascent & Pine Forest Sunset", detail: "Morning pickup from Bhubaneswar. Ascend the lush Kalinga Ghat into Daringbadi. Visit Coffee Gardens, Pine Jungle, and Hill View Park." },
        { day: "Day 2", title: "Midubanda Falls, Doluri River & Belghar", detail: "Trek to Midubanda Waterfall, Lovers' Paradise streams, Emu Farm, and scenic drive through Belghar tribal valleys." },
        { day: "Day 3", title: "Misty Morning Walk & Return to Bhubaneswar", detail: "Fresh Kandhamal turmeric & hill-coffee shopping before scenic descent back to Bhubaneswar." }
      ]
    },
    {
      id: "pkg-koraput-highlands",
      title: "Misty Koraput & Deomali Expedition",
      badge: "Signature Highland",
      duration: "5 Days / 4 Nights",
      daysCount: 5,
      pricePerPerson: 15999,
      originalPrice: 19500,
      destinations: ["koraput"],
      routeText: "Koraput • Deomali Peak • Duduma • Gupteswar",
      category: "Hills & Tribal Culture",
      image: "assets/images/dest-koraput.jpg",
      summary:
        "Stand above the clouds at Deomali—Odisha's highest mountain peak—feel the spray of 175m Duduma Waterfall, explore Gupteswar caves, and experience authentic Koraput coffee culture.",
      inclusions: [
        "4 Nights Boutique Hill Resort / Eco-Stay",
        "Dedicated Highland SUV (Innova/Ertiga) with Local Expert",
        "Sunrise Deomali Summit Excursion & Picnic Breakfast",
        "Duduma, Gupteswar & Kolab Sightseeing",
        "Station / Airport Transfers (Koraput/Vizag/Bhubaneswar options)"
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival Koraput & Sabara Srikhetra", detail: "Check into your highland retreat. Visit Sabara Srikhetra Jagannath Temple and Tribal Museum; sunset by Kolab Reservoir." },
        { day: "Day 2", title: "Sunrise Above Clouds at Deomali Peak", detail: "Early drive to 1,672m Deomali summit for panoramic cloud valleys, followed by Rani Duduma waterfall & Koraput coffee estate tasting." },
        { day: "Day 3", title: "Thundering Duduma Waterfall & Tribal Haat", detail: "Full-day journey to Duduma Waterfall (Machkund gorge) and curated visit to a vibrant weekly indigenous haat." },
        { day: "Day 4", title: "Gupteswar Sacred Cave & Sabari Forest", detail: "Explore the ancient limestone Gupteswar cave shrine surrounded by deep Sal jungles and Sabari river bends." },
        { day: "Day 5", title: "Highland Morning & Onward Departure", detail: "Pick up single-origin Koraput Arabica beans before drop at Koraput/Jeypore station or overnight transfer." }
      ]
    },
    {
      id: "pkg-similipal-mayurbhanj",
      title: "Similipal Safari & Mayurbhanj Trail",
      badge: "Wildlife & Falls",
      duration: "4 Days / 3 Nights",
      daysCount: 4,
      pricePerPerson: 13999,
      originalPrice: 16800,
      destinations: ["mayurbhanj", "bhubaneswar"],
      routeText: "Bhubaneswar • Baripada • Similipal • Devkund • Khiching",
      category: "Wildlife & Adventure",
      image: "assets/images/dest-mayurbhanj.jpg",
      summary:
        "Venture into Similipal Biosphere Reserve by 4x4 safari to witness Barehipani & Joranda waterfalls, wild elephants, royal Belgadia heritage, and Devkund's secret canyon pool.",
      inclusions: [
        "3 Nights Jungle Eco-Lodge / Heritage Stay + Meals",
        "Similipal Reserve Forest Entry Permits & 4x4 Safari",
        "Devkund & Khiching Guided Excursion",
        "Private AC Transfer from Bhubaneswar / Balasore"
      ],
      itinerary: [
        { day: "Day 1", title: "Bhubaneswar to Baripada & Royal Heritage", detail: "Scenic highway drive north to Mayurbhanj; afternoon visit to Belgadia Palace precincts and local Chhau craft workshop." },
        { day: "Day 2", title: "Full-Day Similipal 4x4 Reserve Safari", detail: "Enter via Pithabata gate for full-day jungle safari covering Chahala grasslands, Barehipani Waterfall, and Joranda Waterfall." },
        { day: "Day 3", title: "Devkund Waterfall Canyon & Khiching", detail: "Morning forest trek to Devkund Waterfall & Shakti Peetha, followed by afternoon drive to carved chlorite Khiching Temple." },
        { day: "Day 4", title: "Baripada Mudhi Mansa Trail & Return", detail: "Savour famous Baripada delicacies & Sabai crafts before returning comfortably to Bhubaneswar." }
      ]
    },
    {
      id: "pkg-grand-odisha",
      title: "The Grand Complete Odisha Odyssey",
      badge: "All 7 Regions",
      duration: "9 Days / 8 Nights",
      daysCount: 9,
      pricePerPerson: 32999,
      originalPrice: 39500,
      destinations: ["bhubaneswar", "cuttack", "konark", "puri", "daringbadi", "koraput", "mayurbhanj"],
      routeText: "All 7 Destinations: Coast • Silver City • Hills • Similipal",
      category: "Signature Expedition",
      image: "assets/images/dest-puri.jpg",
      summary:
        "Our flagship end-to-end Odisha showcase linking every signature landscape—temples of Bhubaneswar & Konark, Puri shores, Cuttack filigree, Daringbadi pines, Koraput peaks, and Similipal safaris.",
      inclusions: [
        "8 Nights Curated 3★/4★ Resorts & Eco-Camps + Daily Breakfast",
        "Dedicated Innova Crysta / SUV with Senior DMC Chauffeur",
        "Chilika Dolphin Cruise & Similipal 4x4 Safari Included",
        "All Monument Guides, Entry Assistance & Night Rail/Road Options"
      ],
      itinerary: [
        { day: "Day 1", title: "Bhubaneswar Kalinga Heritage & Dhauli", detail: "Arrival BBI, Lingaraj, Mukteshwar, Udayagiri caves, and evening Dhauli Stupa." },
        { day: "Day 2", title: "Cuttack Silver City & Mahanadi Bridge", detail: "Barabati Fort, Tarakasi silver workshops, Netaji Museum, and Dhabaleswar sunset." },
        { day: "Day 3", title: "Konark Sun Temple & Puri Golden Beach", detail: "Marine Drive to Konark Sun Temple, Chandrabhaga, and check-in at Puri beachfront." },
        { day: "Day 4", title: "Jagannath Darshan, Raghurajpur & Chilika", detail: "Morning temple darshan, Pattachitra artisans, and Chilika Irrawaddy dolphin cruise." },
        { day: "Day 5", title: "Coastal Plains to Daringbadi Pine Hills", detail: "Ascend Kalinga Ghat into Daringbadi; Coffee Gardens, Pine Forest & evening bonfire." },
        { day: "Day 6", title: "Daringbadi Waterfalls to Koraput Highlands", detail: "Midubanda Waterfall morning trek, then scenic Eastern Ghats drive south to Koraput." },
        { day: "Day 7", title: "Deomali Cloud Peak & Duduma Cascade", detail: "Dawn at Deomali Peak, Tribal Museum, and thundering Duduma Waterfall excursion." },
        { day: "Day 8", title: "Transfer to Mayurbhanj & Similipal Base", detail: "Overnight express/transfer to Northern Odisha for Similipal wilderness check-in." },
        { day: "Day 9", title: "Similipal 4x4 Safari, Barehipani & Farewell", detail: "Morning jungle safari to Barehipani & Joranda falls before return drop to Bhubaneswar." }
      ]
    }
  ],

  selfDriveFleet: [
    {
      id: "sd-swift",
      name: "Maruti Suzuki Swift",
      segment: "Nimble Hatchback",
      transmission: "Manual",
      fuel: "Petrol",
      seats: 5,
      ratePerDay: 1599,
      kmLimit: "300 km/day included",
      deposit: "₹3,000 Refundable",
      hubs: ["Bhubaneswar", "Puri", "Konark", "Cuttack"],
      image: "assets/images/self-drive-odisha.jpg",
      bestFor: "City hops, Cuttack food runs & Bhubaneswar–Puri–Konark triangle."
    },
    {
      id: "sd-i20",
      name: "Hyundai i20 Asta IVT",
      segment: "Premium Automatic",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      ratePerDay: 1999,
      kmLimit: "300 km/day included",
      deposit: "₹4,000 Refundable",
      hubs: ["Bhubaneswar", "Puri", "Cuttack"],
      image: "assets/images/self-drive-odisha.jpg",
      bestFor: "Effortless automatic cruising along Puri–Konark Marine Drive."
    },
    {
      id: "sd-nexon",
      name: "Tata Nexon XZ+",
      segment: "5-Star Compact SUV",
      transmission: "Manual",
      fuel: "Diesel",
      seats: 5,
      ratePerDay: 2499,
      kmLimit: "350 km/day included",
      deposit: "₹5,000 Refundable",
      hubs: ["Bhubaneswar", "Puri", "Konark", "Cuttack"],
      image: "assets/images/self-drive-odisha.jpg",
      bestFor: "High ground clearance for Chilika, Konark coast & round-trips."
    },
    {
      id: "sd-thar",
      name: "Mahindra Thar 4x4",
      segment: "Lifestyle Adventure SUV",
      transmission: "Automatic",
      fuel: "Diesel",
      seats: 4,
      ratePerDay: 3999,
      kmLimit: "350 km/day included",
      deposit: "₹8,000 Refundable",
      hubs: ["Bhubaneswar", "Puri", "Konark"],
      image: "assets/images/self-drive-odisha.jpg",
      bestFor: "Sunset beach drives at Chandrabhaga & statement coastal road trips."
    },
    {
      id: "sd-innova",
      name: "Toyota Innova Crysta",
      segment: "Executive 7-Seater",
      transmission: "Manual",
      fuel: "Diesel",
      seats: 7,
      ratePerDay: 3699,
      kmLimit: "350 km/day included",
      deposit: "₹7,000 Refundable",
      hubs: ["Bhubaneswar", "Puri", "Cuttack"],
      image: "assets/images/self-drive-odisha.jpg",
      bestFor: "Large families & friends touring the coastal heritage circuit together."
    },
    {
      id: "sd-re350",
      name: "Royal Enfield Classic 350",
      segment: "Heritage Cruiser Bike",
      transmission: "Manual",
      fuel: "Petrol",
      seats: 2,
      ratePerDay: 999,
      kmLimit: "Unlimited km",
      deposit: "₹2,000 Refundable",
      hubs: ["Bhubaneswar", "Puri", "Konark", "Cuttack"],
      image: "assets/images/self-drive-odisha.jpg",
      bestFor: "Solo riders & couples riding the breezy Puri–Konark Marine Drive."
    }
  ]
};
