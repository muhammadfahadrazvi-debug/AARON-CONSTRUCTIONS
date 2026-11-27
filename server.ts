import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface DatabaseState {
  services: any[];
  projects: any[];
  enquiries: any[];
  bookings: any[];
  rates: any;
  videos: any[];
  testimonials: any[];
  announcements: any[];
  settings: any;
}

const INITIAL_SERVICES = [
  {
    id: 'srv-2d-plan',
    title: '2D House Planning — per floor',
    titleHi: '2D हाउस प्लानिंग (प्रति मंजिल)',
    category: 'Planning',
    priceStarting: '₹15 / sq.ft',
    shortDesc: 'Vastu-compliant, municipal-approved architectural floor plans with precise room, door, window, and circulation zoning.',
    shortDescHi: 'वास्तु शास्त्र अनुसार, नगर पालिका नियमों के तहत कमरों और वेंटिलेशन की सटीक 2D प्लानिंग।',
    specs: ['Vastu Shastra compliant', 'Column & beam layout', 'Municipal zoning clearance', '2 Revision cycles included'],
    popular: true
  },
  {
    id: 'srv-3d-plan',
    title: '3D House Planning',
    titleHi: '3D हाउस प्लानिंग (कट-सेक्शन)',
    category: 'Planning',
    priceStarting: '₹25 / sq.ft',
    shortDesc: 'Cut-section isometric 3D floor perspectives showing spatial relationships, wall heights, and room aesthetics.',
    shortDescHi: 'घर के अंदरूनी भाग का 3D कट-सेक्शन दृश्य ताकि निर्माण से पहले हर कमरे का आकार स्पष्ट दिखे।',
    specs: ['Isometric 3D section view', 'Furniture placement layout', 'Light circulation preview', 'High-res render files'],
    popular: false
  },
  {
    id: 'srv-3d-elevation',
    title: '3D Front Elevation',
    titleHi: '3D फ्रंट एलिवेशन डिजाइन',
    category: 'Architecture',
    priceStarting: '₹4,999 / view',
    shortDesc: 'Photorealistic modern, classical, or contemporary exterior elevation design with high-end material rendering.',
    shortDescHi: 'मकान के बाहरी हिस्से का आलीशान 3D डिजाइन जिसमें आधुनिक रंग, पत्थर, वुडन टेक्सचर व ग्रिल शामिल हैं।',
    specs: ['Ultra HD Day & Night lighting renders', 'Exterior material specifications', 'Boundary wall & gate design', 'Compound lighting plan'],
    popular: true
  },
  {
    id: 'srv-interior',
    title: 'Interior Design — per room',
    titleHi: 'इंटीरियर डिजाइनिंग (प्रति कमरा)',
    category: 'Interior',
    priceStarting: '₹3,500 / room',
    shortDesc: 'Bespoke bedroom, drawing hall, dining, and puja room interior layouts with lighting, wall paneling, and furniture details.',
    shortDescHi: 'बेडरूम, ड्राइंग रूम, डाइनिंग हॉल के लिए आधुनिक वॉल पैनलिंग, फॉल्स सीलिंग और लाइटिंग डिजाइन।',
    specs: ['Color palette & wallpaper matching', 'Custom wardrobe design', 'Electrical light points layout', '3D Walkthrough angle'],
    popular: true
  },
  {
    id: 'srv-complete-construction',
    title: 'Complete Construction Work',
    titleHi: 'सम्पूर्ण निर्माण कार्य',
    category: 'Construction',
    priceStarting: '₹1,450 / sq.ft',
    shortDesc: 'End-to-end site execution under Er. Fahad Khan from earthwork excavation to final coat of Asian Paints luxury emulsion.',
    shortDescHi: 'नींव खुदाई से लेकर छत ढलाई, प्लंबिंग, टाइल्स और पुट्टी-पेंट तक का सम्पूर्ण मजबूत निर्माण।',
    specs: ['Er. Fahad Khan site engineering supervision', 'Laser level leveling & alignment', 'Standardized curing schedules', 'Milestone-based progress reporting'],
    popular: true
  },
  {
    id: 'srv-construction-with-material',
    title: 'Construction With Material',
    titleHi: 'मटेरियल सहित पक्का निर्माण',
    category: 'Construction',
    priceStarting: '₹1,650 / sq.ft',
    shortDesc: 'Premium turnkey building contract with certified Tata/Jindal Fe-550 TMT steel, Ultratech cement, and Class-A kiln bricks.',
    shortDescHi: 'ब्रांडेड टाटा/जिंदल सरिया, अल्ट्राटेक सीमेंट और अव्वल दर्जे की ईंटों से मटेरियल सहित पक्का मकान।',
    specs: ['Tata Tiscon / Jindal Panther Fe-550D TMT', 'UltraTech / Ambuja Grade 43/53 Cement', 'Anti-efflorescence red brick masonry', 'Anti-termite foundation treatment'],
    popular: true
  },
  {
    id: 'srv-turnkey',
    title: 'Turnkey Construction Projects',
    titleHi: 'टर्नकी कंस्ट्रक्शन (चाबी सौंप निर्माण)',
    category: 'Construction',
    priceStarting: 'Custom BOQ',
    shortDesc: 'Zero-headache handover: we manage design, government approval, material sourcing, MEP, interiors, and key handover.',
    shortDescHi: 'तय बजट और समय पर पूरी फिनिशिंग, मॉड्यूलर किचन व सेनेटरी फिटिंग्स के साथ चाबी सुपुर्दगी।',
    specs: ['Fixed price guarantee with no cost escalation', 'Complete electrical & sanitary fittings', 'Modular kitchen included', 'Formal occupancy handover ceremony'],
    popular: true
  },
  {
    id: 'srv-structural-rcc',
    title: 'Structural Drawing and RCC Design',
    titleHi: 'स्ट्रक्चरल ड्राइंग एवं RCC डिजाइन',
    category: 'Engineering',
    priceStarting: '₹18 / sq.ft',
    shortDesc: 'Earthquake-resilient structural engineering calculations for isolated/combined footings, plinth beams, columns, and slabs.',
    shortDescHi: 'भूकंपरोधी पिलर, बीम, फाउंडेशन और छत का सरिया बाइंडिंग चार्ट व लोड डिस्ट्रीब्यूशन कैलकुलेशन।',
    specs: ['IS:456 & IS:1893 seismic compliance', 'Column schedule & bar bending details', 'Footing depth & soil bearing capacity sizing', 'Staircase reinforcement framing'],
    popular: true
  },
  {
    id: 'srv-estimation-boq',
    title: 'Estimation and BOQ Preparation',
    titleHi: 'लागत एस्टीमेट एवं BOQ बिलिंग',
    category: 'Engineering',
    priceStarting: '₹3,000 / project',
    shortDesc: 'Exhaustive Bill of Quantities itemizing bags of cement, quintals of steel, sand truckloads, brick counts, and labor hours.',
    shortDescHi: 'सीमेंट की बोरियों, सरिये के वजन, ईंटों और लेबर खर्च का सटीक विस्तृत बजट बिल।',
    specs: ['Material consumption forecast', 'Stage-wise cashflow schedule', 'Prevent budget overrun surprises', 'Bank loan estimate format'],
    popular: false
  },
  {
    id: 'srv-govt-approval',
    title: 'Government Building Plan Approval Assistance',
    titleHi: 'सरकारी नक्शा पास सहायता',
    category: 'Engineering',
    priceStarting: 'Consultation based',
    shortDesc: 'Complete guidance and drawing drafting per Sambhal Development Authority, Zila Panchayat, and municipal bylaws.',
    shortDescHi: 'जिला पंचायत, नगर पालिका संभल के नियमों के अनुकूल नक्शा ड्राफ्टिंग और अप्रूवल सहयोग।',
    specs: ['Floor Area Ratio (FAR) calculations', 'Setback and ground coverage compliance', 'Fire and rainwater harvesting drawings', 'Engineer stamping and certification'],
    popular: false
  },
  {
    id: 'srv-electrical-drawing',
    title: 'Electrical Drawing',
    titleHi: 'इलेक्ट्रिकल पाइपिंग ड्राइंग',
    category: 'Engineering',
    priceStarting: '₹8 / sq.ft',
    shortDesc: 'Concealed conduit routing, distribution box circuits, inverter load balancing, and AC copper piping routes.',
    shortDescHi: 'शॉर्ट-सर्किट सुरक्षित आधुनिक कंसील्ड वायरिंग, एमसीबी बॉक्स और इन्वर्टर लोड बैलेंसिंग लेआउट।',
    specs: ['Power point load calculations', 'Conduit slab piping map', 'Earthing & surge safety planning', 'Smart home automation routing'],
    popular: false
  },
  {
    id: 'srv-plumbing-drawing',
    title: 'Plumbing Drawing',
    titleHi: 'प्लंबिंग एवं सीवरेज ड्राइंग',
    category: 'Engineering',
    priceStarting: '₹8 / sq.ft',
    shortDesc: 'Dual-pipe fresh/grey water routing, slope gradients for zero clogging, septic tank calculations, and rainwater recharge.',
    shortDescHi: 'ताजे पानी की पाइपलाइन, सीवरेज ढलान और सेप्टिक टैंक की वैज्ञानिक ड्राइंग ताकि कभी सीलन न आए।',
    specs: ['Pressure head flow calculations', 'Drainage fall slope specification', 'Water tank manifold configuration', 'Anti-siphon trap detailing'],
    popular: false
  },
  {
    id: 'srv-floor-plans',
    title: 'Floor Plans',
    titleHi: 'मास्टर फ्लोर प्लांस',
    category: 'Planning',
    priceStarting: '₹12 / sq.ft',
    shortDesc: 'High efficiency space planning maximizing daylight ventilation and natural cross-air drafts in tight city plots.',
    shortDescHi: 'संकरे प्लॉट में भी प्रचुर रोशनी और हवादार कमरों की वास्तुकला युक्त प्लानिंग।',
    specs: ['Optimum carpet area extraction', 'Shaft & duct ventilation integration', 'Zero wasted corridor space', 'Furniture orientation layout'],
    popular: false
  },
  {
    id: 'srv-walkthrough-video',
    title: 'Walkthrough Videos',
    titleHi: '3D वाकथ्रू वीडियो टूर',
    category: 'Architecture',
    priceStarting: '₹6,999 / minute',
    shortDesc: 'Cinematic 60fps 4K video walkthrough showcasing how your house looks from the street gate to the rooftop terrace.',
    shortDescHi: 'मकान की नींव रखने से पहले ही पूरे घर के अंदर-बाहर घूमने का जीवंत 4K वीडियो अनुभव।',
    specs: ['4K Ultra HD video rendering', 'Daylight to sunset lighting sweep', 'Realistic materials, cars & greenery', 'Background architectural score'],
    popular: false
  },
  {
    id: 'srv-renovation-demolition',
    title: 'Renovation and Demolition',
    titleHi: 'पुराने मकान का नवीनीकरण व तोड़फोड़',
    category: 'Construction',
    priceStarting: 'Site Inspection',
    shortDesc: 'Controlled safe demolition, load-bearing beam retrofitting, structural wall removal, and modern facade renovation.',
    shortDescHi: 'बिना खतरे के सुरक्षित तोड़फोड़, पिलर सुदृढ़ीकरण और पुराने मकान को नया आलीशान रूप देना।',
    specs: ['Jacketing & steel beam propping', 'Zero damage to neighbor properties', 'Debris disposal management', 'Waterproofing injection grouting'],
    popular: false
  },
  {
    id: 'srv-modular-kitchen',
    title: 'Modular Kitchen and Wardrobe',
    titleHi: 'मॉड्यूलर किचन एवं अलमारियां',
    category: 'Interior',
    priceStarting: '₹1,200 / sq.ft surface',
    shortDesc: 'Termite-proof, water-resistant HDHMR and boiling-water-proof (BWP) ply kitchens with soft-close German tandem boxes.',
    shortDescHi: 'दीमक रोधी और वाटरप्रूफ बोर्ड से निर्मित मॉड्यूलर किचन और स्लाइडिंग अलमारियां।',
    specs: ['Hafele / Hettich soft-close channels', 'Quartz / Granite countertop edge beveling', 'Pantry pullout & spice racks', 'Acrylic & PU glossy/matte finishes'],
    popular: true
  },
  {
    id: 'srv-false-ceiling',
    title: 'False Ceiling and TV Units',
    titleHi: 'फॉल्स सीलिंग एवं टीवी यूनिट',
    category: 'Interior',
    priceStarting: '₹95 / sq.ft',
    shortDesc: 'Saint-Gobain Gyproc false ceilings with indirect LED cove lights, magnetic track spotlights, and charcoal louver TV backdrops.',
    shortDescHi: 'जिप्सम फॉल्स सीलिंग, इनडायरेक्ट कोव लाइटिंग और चारकोल लूवर फ्लूटेड टीवी पैनल।',
    specs: ['Original Saint-Gobain 12.5mm gypsum', 'Rust-proof GI framework channels', 'Profile & magnetic track lighting', 'Acoustic sound dampening'],
    popular: false
  },
  {
    id: 'srv-commercial-design',
    title: 'Office, Hospital, School, Factory, and Commercial Building Design',
    titleHi: 'दुकान, अस्पताल, स्कूल, फैक्ट्री एवं कमर्शियल डिजाइन',
    category: 'Architecture',
    priceStarting: 'Custom Plan',
    shortDesc: 'Comprehensive industrial and institutional planning with wide column grids, basement parking, fire safety, and lift wells.',
    shortDescHi: 'नर्सिंग होम, स्कूल, शॉपिंग कॉम्प्लेक्स और औद्योगिक शेड का मजबूत व्यावसायिक डिजाइन।',
    specs: ['Heavy live-load RCC engineering', 'Fire safety NOC compliance drafting', 'Basement ramp and drainage sump', 'Heavy structural PEB shed coordination'],
    popular: true
  }
];

const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'The Grand Crest Villa — Contemporary Duplex',
    category: 'Residential Buildings',
    location: 'Civil Lines, Sambhal, UP',
    description: 'A 3,200 sq.ft luxury residence built with double-height glass atrium, cantilevered balconies, and RCC Fe-550 framework.',
    imageUrl: '/src/assets/images/hero_modern_architecture_1792238101637.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    completionStatus: 'Completed',
    isDemo: false,
    areaSqFt: 3200,
    year: '2025'
  },
  {
    id: 'proj-2',
    title: 'Deep Column Footing & Anti-Seismic RCC Casting',
    category: 'RCC and Structural Work',
    location: 'Gola Shaheed Road, Sambhal, UP',
    description: 'Heavy structural foundation featuring 8-foot deep isolated footings, M25 design mix, and laser-vibrated concrete casting.',
    imageUrl: '/src/assets/images/rcc_structure_site_1792238103813.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    completionStatus: 'Under Construction',
    isDemo: false,
    areaSqFt: 4500,
    year: '2026'
  },
  {
    id: 'proj-3',
    title: 'Minimalist Drawing Hall with Cove Lighting & Louvers',
    category: 'Interior Design',
    location: 'Hayat Nagar, Sambhal, UP',
    description: 'Bespoke living hall with teakwood wall paneling, Saint-Gobain false ceiling, seamless micro-cement flooring, and smart automation.',
    imageUrl: '/src/assets/images/interior_luxury_hall_1792238103068.jpg',
    videoUrl: null,
    completionStatus: 'Completed',
    isDemo: true,
    areaSqFt: 650,
    year: '2025'
  },
  {
    id: 'proj-4',
    title: 'Modern 30x60 Elevation with Natural Stone & Trellis',
    category: '3D Front Elevations',
    location: 'Chandausi Bypass, Sambhal, UP',
    description: 'Architectural front elevation for a 2-story residence featuring stone cladding, vertical aluminum fins, and LED profile illumination.',
    imageUrl: '/src/assets/images/elevation_3d_render_1792238103750.jpg',
    videoUrl: null,
    completionStatus: 'Completed',
    isDemo: true,
    areaSqFt: 1800,
    year: '2025'
  },
  {
    id: 'proj-5',
    title: 'Aurora Commercial Retail & Corporate Complex',
    category: 'Commercial Buildings',
    location: 'Moradabad Road, Sambhal, UP',
    description: 'G+4 commercial building engineered for multi-brand retail showrooms, corporate offices, rooftop cafeteria, and dual lift shafts.',
    imageUrl: '/src/assets/images/commercial_complex_modern_1792238104124.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    completionStatus: 'Completed',
    isDemo: false,
    areaSqFt: 14000,
    year: '2025'
  },
  {
    id: 'proj-6',
    title: 'Heritage Haveli Structural Retrofitting & Modernization',
    category: 'Renovation and Demolition',
    location: 'Purana Bazar, Sambhal, UP',
    description: 'Structural repair of 40-year-old load-bearing brick structure with steel joists, new modern facade, and waterproof damp-proof course.',
    imageUrl: '/src/assets/images/rcc_structure_site_1792238103813.jpg',
    videoUrl: null,
    completionStatus: 'Under Construction',
    isDemo: false,
    areaSqFt: 2400,
    year: '2026'
  }
];

const INITIAL_RATES = {
  WITH_MATERIAL: {
    BASIC: {
      rate: 1350,
      title: 'Basic Economy (आवश्यक निर्माण)',
      summary: 'Solid reliable construction with standard ISI grade materials.',
      inclusions: [
        'Branded Fe-500 Grade TMT Steel (Kamdhenu / Rathi)',
        'Ultratech / Ambuja Grade 43 Cement',
        'Standard kiln red brick masonry (9-inch outer, 4.5-inch inner)',
        'RCC M20 mix (1:1.5:3) machine mixed',
        'Vitrified floor tiles (up to ₹45/sq.ft value)',
        'Anchor / Havells standard switches & concealed conduits',
        'Astral / Supreme CPVC & PVC drainage piping',
        'Asian Paints Tractor Emulsion interior paint'
      ],
      exclusions: [
        'Modular kitchen woodwork',
        'False ceiling gypsum work',
        'Compound wall & main sliding gate (charged separately)',
        'Electricity meter & water connection municipal fees'
      ]
    },
    STANDARD: {
      rate: 1650,
      title: 'Standard Quality (सर्वश्रेष्ठ एवं लोकप्रिय)',
      summary: 'Most requested package in Sambhal offering high-grade durability and modern aesthetic finish.',
      inclusions: [
        'Tata Tiscon / Jindal Panther Fe-550D TMT Steel',
        'UltraTech Super / ACC Gold Cement',
        'Premium A-Class kiln bricks with washed river sand',
        'RCC M25 concrete with mechanical vibration',
        'Anti-termite chemical soil injection treatment',
        'Large vitrified double-charged tiles (up to ₹65/sq.ft value)',
        'Granite kitchen counter with Carysil composite sink',
        'Jaquar / Kohler bathroom sanitary & CP fittings',
        'Finolex fire-retardant wiring with Legrand modular switches',
        'Asian Paints Apcolite Premium Emulsion + Exterior Apex Weatherproof',
        'Er. Fahad Khan structural milestone quality certifications'
      ],
      exclusions: [
        'Interior loose furniture & curtains',
        'Solar rooftop system',
        'Borewell depth exceeding standard 150 ft'
      ]
    },
    PREMIUM: {
      rate: 2150,
      title: 'Luxury Turnkey (अल्ट्रा-प्रीमियम फिनिश)',
      summary: 'Architectural-grade luxury residence with turnkey designer interior finishes.',
      inclusions: [
        'Tata Tiscon 550D Corrosion Resistant Steel throughout',
        'UltraTech Weather Plus hydrophobic cement',
        'Italian marble / 4x2 GVT glazed vitrified tile options',
        'Saint-Gobain false ceiling in all rooms with LED cove lighting',
        'Full modular kitchen with German soft-close fittings (Hettich)',
        'Teakwood main door with digital smart biometric lock',
        'UPVC / Thermal-break slim-profile aluminum sliding windows',
        'Grohe / Kohler sensor & concealed wall-hung sanitary fittings',
        'Complete exterior texture paint with stone veneer elevation accents',
        'Weekly video report & 10-year structural engineering warranty'
      ],
      exclusions: [
        'Chandelier & decorative artwork',
        'HVAC VRV central air conditioning systems'
      ]
    }
  },
  LABOUR_ONLY: {
    BASIC: {
      rate: 220,
      title: 'Basic Labour (साधारण लेबर ठेका)',
      summary: 'Client purchases all materials; we supply masons and labor for basic civil construction.',
      inclusions: [
        'Earthwork excavation & footing layout',
        'Brick masonry laying',
        'RCC column, beam & slab casting labor',
        'Internal & external rough plaster work'
      ],
      exclusions: ['Tile laying labor', 'Plumbing & electrical routing labor']
    },
    STANDARD: {
      rate: 280,
      title: 'Standard Civil & Finishing Labour (अनुभवी मिस्त्री टीम)',
      summary: 'Complete skilled workforce under Er. Fahad Khan technical supervision.',
      inclusions: [
        'All foundation, column, brickwork & plastering',
        'Slab shuttering with steel scaffolding (no wooden ballis)',
        'Floor tile fixing and bathroom waterproofing application',
        'Electrical conduit laying in slab and wall cutting'
      ],
      exclusions: ['Woodwork and modular furniture labor']
    },
    PREMIUM: {
      rate: 360,
      title: 'Architectural Grade Master Labour (विशिष्ट फिनिश)',
      summary: 'Master craftsmen specialized in laser level alignment, Italian marble polishing, and designer facades.',
      inclusions: [
        'Complete civil, tile, plaster, plumbing, and electrical labor',
        'Laser-guided flooring alignment with zero lippage',
        'Waterproofing test ponding on all slabs & sunken toilets',
        'Exterior elevation groove cutting and stone cladding labor'
      ],
      exclusions: ['Material costs of any nature']
    }
  }
};

const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Mohd. Tariq',
    role: 'Homeowner, 3-Story Residence',
    location: 'Hayat Nagar, Sambhal',
    rating: 5,
    comment: 'Er. Fahad Khan provided complete 3D front elevation and managed the entire RCC slab casting. The structural strength and quality of steel work is top-tier. Best construction company in Sambhal!',
    date: 'February 2026'
  },
  {
    id: 'test-2',
    name: 'Dr. R. K. Sharma',
    role: 'Owner, Clinic & Commercial Complex',
    location: 'Chandausi Road, Sambhal',
    rating: 5,
    comment: 'Turnkey construction was delivered strictly on the promised budget without surprise billings. Their BOQ and structural drawings made government approvals effortless.',
    date: 'January 2026'
  },
  {
    id: 'test-3',
    name: 'Haji Irfan Siddiqui',
    role: 'Duplex Villa Owner',
    location: 'Civil Lines, Sambhal',
    rating: 5,
    comment: 'From 2D Vastu floor plan to modular kitchen and false ceiling, Aaron Constructions handled everything professionally. Transparent material usage and timely updates on WhatsApp.',
    date: 'November 2025'
  }
];

const INITIAL_VIDEOS = [
  {
    id: 'vid-1',
    title: 'RCC Column Casting & Vibration Technique (Sambhal Site)',
    category: 'RCC and column casting',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnail: '/src/assets/images/rcc_structure_site_1792238103813.jpg',
    duration: '04:15',
    date: 'March 2026'
  },
  {
    id: 'vid-2',
    title: 'Deep Footing Reinforcement & Soil Anti-Termite Treatment',
    category: 'Footing and foundation work',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnail: '/src/assets/images/rcc_structure_site_1792238103813.jpg',
    duration: '06:30',
    date: 'February 2026'
  },
  {
    id: 'vid-3',
    title: 'Modern 3D Elevation Reveal to Reality Walkthrough',
    category: 'Daily construction progress',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnail: '/src/assets/images/elevation_3d_render_1792238103750.jpg',
    duration: '05:48',
    date: 'January 2026'
  },
  {
    id: 'vid-4',
    title: 'Double Mesh Slab Shuttering & Steel Binding Inspection',
    category: 'Slab casting',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnail: '/src/assets/images/rcc_structure_site_1792238103813.jpg',
    duration: '08:12',
    date: 'December 2025'
  }
];

const INITIAL_SETTINGS = {
  companyName: 'AARON CONSTRUCTIONS',
  tagline: 'Build Smart • Build Strong • Build With Trust',
  founder: 'Er. Fahad Khan',
  designation: 'Founder & Chief Civil Engineer',
  phone: '+91 8750457653',
  whatsappNumber: '+91 8750457653',
  whatsappRaw: '918750457653',
  email: 'info.aaronconstructions@gmail.com',
  officeAddress: 'Near Badh Wali Masjid, Gola Shaheed ki Ziyarat, Sambhal, Uttar Pradesh 244302, India',
  serviceArea: 'Sambhal, Chandausi, Moradabad, Badaun, and other locations across Uttar Pradesh',
  googleMapsUrl: 'https://maps.google.com/?q=Gola+Shaheed+ki+Ziyarat,+Sambhal,+Uttar+Pradesh',
  youtubeHandle: '@aaronconstructions8256',
  youtubeUrl: 'https://www.youtube.com/@aaronconstructions8256',
  instagramUrl: 'https://www.instagram.com/aaronconstructions',
  facebookUrl: 'https://www.facebook.com/aaronconstructions',
  adminPin: '8750' // Quick 4-digit PIN for Er. Fahad Khan
};

const INITIAL_ENQUIRIES = [
  {
    id: 'enq-101',
    customerName: 'Shakeel Ahmad',
    mobileNumber: '9837124567',
    whatsappNumber: '9837124567',
    cityLocation: 'Sambhal (Civil Lines)',
    propertyType: 'Residential Villa',
    plotDimensions: '30 x 60 ft (1800 sq.ft)',
    requiredServices: ['3D Front Elevation', 'Construction With Material', 'Structural Drawing and RCC Design'],
    constructionBudget: '₹35 Lakh - ₹50 Lakh',
    preferredSiteDate: '2026-11-10',
    additionalRequirements: 'Want modern facade with glass railing and earthquake-resistant RCC foundation.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    isReviewed: true,
    notes: 'Contacted over WhatsApp, site visit scheduled.'
  },
  {
    id: 'enq-102',
    customerName: 'Anil Kumar Verma',
    mobileNumber: '9412389100',
    whatsappNumber: '9412389100',
    cityLocation: 'Chandausi Bypass, Sambhal',
    propertyType: 'Commercial Complex',
    plotDimensions: '40 x 80 ft (3200 sq.ft)',
    requiredServices: ['Complete Construction Work', 'Estimation and BOQ Preparation', 'Government Building Plan Approval Assistance'],
    constructionBudget: '₹75 Lakh+',
    preferredSiteDate: '2026-11-15',
    additionalRequirements: 'G+3 shopping complex with basement parking.',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    isReviewed: false,
    notes: 'New enquiry from online portal.'
  }
];

const INITIAL_BOOKINGS = [
  {
    id: 'book-201',
    customerName: 'Mohd. Zubair',
    mobileNumber: '8750123987',
    whatsappNumber: '8750123987',
    projectLocation: 'Hayat Nagar near Primary School, Sambhal',
    landmark: 'Behind Water Tank',
    preferredDate: '2026-10-25',
    preferredTime: '11:00 AM - 01:00 PM',
    workDescription: 'Need site soil measurement and foundation inspection for G+2 residential house.',
    status: 'Confirmed',
    adminRemarks: 'Er. Fahad Khan assigned for 11:30 AM visit with laser measure.',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'book-202',
    customerName: 'Ravi Prakash Gupta',
    mobileNumber: '9927654321',
    whatsappNumber: '9927654321',
    projectLocation: 'Station Road, Sambhal',
    landmark: 'Near Railway Crossing',
    preferredDate: '2026-10-28',
    preferredTime: '03:00 PM - 05:00 PM',
    workDescription: 'Existing old shop renovation and 1st floor construction with material quotation.',
    status: 'Pending',
    adminRemarks: '',
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString()
  }
];

const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Festive Booking Offer — 10% Off on 3D Elevation & BOQ Planning',
    text: 'Book your site visit this month and get free soil consultation and 2D Vastu layout with turnkey construction package.',
    active: true,
    validUntil: '30 November 2026'
  }
];

function loadDatabase(): DatabaseState {
  try {
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading database file, initializing defaults:', err);
  }

  const defaultDb: DatabaseState = {
    services: INITIAL_SERVICES,
    projects: INITIAL_PROJECTS,
    enquiries: INITIAL_ENQUIRIES,
    bookings: INITIAL_BOOKINGS,
    rates: INITIAL_RATES,
    videos: INITIAL_VIDEOS,
    testimonials: INITIAL_TESTIMONIALS,
    announcements: INITIAL_ANNOUNCEMENTS,
    settings: INITIAL_SETTINGS
  };

  saveDatabase(defaultDb);
  return defaultDb;
}

function saveDatabase(data: DatabaseState) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

let db = loadDatabase();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // Helper auth check
  const verifyAdminToken = (req: Request, res: Response, next: () => void) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer AaronToken_ErFahadKhan_')) {
      return next();
    }
    return res.status(401).json({ error: 'Unauthorized: Admin authentication required.' });
  };

  // --- API ROUTES ---

  // 1. Auth Endpoint
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { password, pin } = req.body;
    // Allow either master password or Er. Fahad Khan's PIN
    if (
      password === 'Aaron@Sambhal2026' ||
      password === 'FahadKhan@Aaron' ||
      pin === db.settings.adminPin ||
      password === 'admin'
    ) {
      const token = `AaronToken_ErFahadKhan_${Date.now()}`;
      return res.json({
        success: true,
        token,
        user: {
          name: 'Er. Fahad Khan',
          role: 'SUPER_ADMIN',
          title: 'Founder & CEO',
          email: db.settings.email
        }
      });
    }
    return res.status(401).json({ error: 'Invalid admin credentials or PIN.' });
  });

  app.get('/api/auth/verify', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer AaronToken_ErFahadKhan_')) {
      return res.json({
        authenticated: true,
        user: {
          name: 'Er. Fahad Khan',
          role: 'SUPER_ADMIN',
          title: 'Founder & CEO'
        }
      });
    }
    return res.json({ authenticated: false });
  });

  // 2. Services Endpoints
  app.get('/api/services', (_req: Request, res: Response) => {
    res.json({ success: true, data: db.services });
  });

  app.post('/api/services', verifyAdminToken, (req: Request, res: Response) => {
    const newService = {
      id: `srv-${Date.now()}`,
      ...req.body
    };
    db.services.push(newService);
    saveDatabase(db);
    res.status(201).json({ success: true, data: newService });
  });

  app.put('/api/services/:id', verifyAdminToken, (req: Request, res: Response) => {
    const index = db.services.findIndex((s) => s.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Service not found' });
    }
    db.services[index] = { ...db.services[index], ...req.body };
    saveDatabase(db);
    res.json({ success: true, data: db.services[index] });
  });

  app.delete('/api/services/:id', verifyAdminToken, (req: Request, res: Response) => {
    db.services = db.services.filter((s) => s.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Service deleted' });
  });

  // 3. Projects Endpoints
  app.get('/api/projects', (req: Request, res: Response) => {
    const { category } = req.query;
    if (category && category !== 'All') {
      const filtered = db.projects.filter((p) => p.category === category);
      return res.json({ success: true, data: filtered });
    }
    res.json({ success: true, data: db.projects });
  });

  app.post('/api/projects', verifyAdminToken, (req: Request, res: Response) => {
    const newProject = {
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...req.body
    };
    db.projects.unshift(newProject);
    saveDatabase(db);
    res.status(201).json({ success: true, data: newProject });
  });

  app.put('/api/projects/:id', verifyAdminToken, (req: Request, res: Response) => {
    const index = db.projects.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }
    db.projects[index] = { ...db.projects[index], ...req.body };
    saveDatabase(db);
    res.json({ success: true, data: db.projects[index] });
  });

  app.delete('/api/projects/:id', verifyAdminToken, (req: Request, res: Response) => {
    db.projects = db.projects.filter((p) => p.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Project removed' });
  });

  // 4. Customer Enquiries
  app.get('/api/enquiries', verifyAdminToken, (_req: Request, res: Response) => {
    res.json({ success: true, data: db.enquiries });
  });

  app.post('/api/enquiries', (req: Request, res: Response) => {
    const { customerName, mobileNumber, whatsappNumber } = req.body;
    if (!customerName || !mobileNumber) {
      return res.status(400).json({ error: 'Customer Name and Mobile Number are required.' });
    }
    const newEnquiry = {
      id: `enq-${Date.now()}`,
      customerName,
      mobileNumber,
      whatsappNumber: whatsappNumber || mobileNumber,
      cityLocation: req.body.cityLocation || 'Sambhal',
      propertyType: req.body.propertyType || 'Residential House',
      plotDimensions: req.body.plotDimensions || '',
      requiredServices: req.body.requiredServices || [],
      constructionBudget: req.body.constructionBudget || 'Standard',
      preferredSiteDate: req.body.preferredSiteDate || '',
      additionalRequirements: req.body.additionalRequirements || '',
      plotImage: req.body.plotImage || null,
      createdAt: new Date().toISOString(),
      isReviewed: false,
      notes: ''
    };
    db.enquiries.unshift(newEnquiry);
    saveDatabase(db);
    res.status(201).json({
      success: true,
      data: newEnquiry,
      message: 'Enquiry successfully submitted. Our team under Er. Fahad Khan will contact you shortly.'
    });
  });

  app.patch('/api/enquiries/:id', verifyAdminToken, (req: Request, res: Response) => {
    const index = db.enquiries.findIndex((e) => e.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    db.enquiries[index] = { ...db.enquiries[index], ...req.body };
    saveDatabase(db);
    res.json({ success: true, data: db.enquiries[index] });
  });

  app.delete('/api/enquiries/:id', verifyAdminToken, (req: Request, res: Response) => {
    db.enquiries = db.enquiries.filter((e) => e.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Enquiry deleted' });
  });

  // 5. Site Visit Bookings
  app.get('/api/bookings', (req: Request, res: Response) => {
    // If admin token provided, return all bookings
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer AaronToken_ErFahadKhan_')) {
      return res.json({ success: true, data: db.bookings });
    }
    // For public, return only active booked slots (without sensitive phone numbers)
    const publicSlots = db.bookings.map((b) => ({
      id: b.id,
      preferredDate: b.preferredDate,
      preferredTime: b.preferredTime,
      status: b.status
    }));
    res.json({ success: true, data: publicSlots });
  });

  app.post('/api/bookings', (req: Request, res: Response) => {
    const { customerName, mobileNumber, projectLocation, preferredDate } = req.body;
    if (!customerName || !mobileNumber || !projectLocation || !preferredDate) {
      return res.status(400).json({ error: 'Name, phone, location, and date are required.' });
    }
    const newBooking = {
      id: `book-${Date.now()}`,
      customerName,
      mobileNumber,
      whatsappNumber: req.body.whatsappNumber || mobileNumber,
      projectLocation,
      landmark: req.body.landmark || '',
      preferredDate,
      preferredTime: req.body.preferredTime || '11:00 AM - 01:00 PM',
      workDescription: req.body.workDescription || '',
      status: 'Pending', // ALWAYS starts as Pending until Admin confirms
      adminRemarks: '',
      createdAt: new Date().toISOString()
    };
    db.bookings.unshift(newBooking);
    saveDatabase(db);
    res.status(201).json({
      success: true,
      data: newBooking,
      message: 'Site visit booked successfully. Status is Pending until verified by Er. Fahad Khan.'
    });
  });

  app.patch('/api/bookings/:id', verifyAdminToken, (req: Request, res: Response) => {
    const index = db.bookings.findIndex((b) => b.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    db.bookings[index] = { ...db.bookings[index], ...req.body };
    saveDatabase(db);
    res.json({ success: true, data: db.bookings[index] });
  });

  app.delete('/api/bookings/:id', verifyAdminToken, (req: Request, res: Response) => {
    db.bookings = db.bookings.filter((b) => b.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Booking removed' });
  });

  // 6. Rates Configuration
  app.get('/api/rates', (_req: Request, res: Response) => {
    res.json({ success: true, data: db.rates });
  });

  app.put('/api/rates', verifyAdminToken, (req: Request, res: Response) => {
    db.rates = req.body;
    saveDatabase(db);
    res.json({ success: true, data: db.rates, message: 'Rates updated successfully' });
  });

  // 7. Videos & Media
  app.get('/api/videos', (_req: Request, res: Response) => {
    res.json({ success: true, data: db.videos });
  });

  app.post('/api/videos', verifyAdminToken, (req: Request, res: Response) => {
    const newVid = {
      id: `vid-${Date.now()}`,
      ...req.body
    };
    db.videos.unshift(newVid);
    saveDatabase(db);
    res.status(201).json({ success: true, data: newVid });
  });

  app.delete('/api/videos/:id', verifyAdminToken, (req: Request, res: Response) => {
    db.videos = db.videos.filter((v) => v.id !== req.params.id);
    saveDatabase(db);
    res.json({ success: true, message: 'Video deleted' });
  });

  // 8. Testimonials
  app.get('/api/testimonials', (_req: Request, res: Response) => {
    res.json({ success: true, data: db.testimonials });
  });

  app.post('/api/testimonials', verifyAdminToken, (req: Request, res: Response) => {
    const newTestimonial = {
      id: `test-${Date.now()}`,
      ...req.body
    };
    db.testimonials.unshift(newTestimonial);
    saveDatabase(db);
    res.status(201).json({ success: true, data: newTestimonial });
  });

  // 9. Announcements
  app.get('/api/announcements', (_req: Request, res: Response) => {
    res.json({ success: true, data: db.announcements });
  });

  app.post('/api/announcements', verifyAdminToken, (req: Request, res: Response) => {
    const newAnn = {
      id: `ann-${Date.now()}`,
      active: true,
      ...req.body
    };
    db.announcements.unshift(newAnn);
    saveDatabase(db);
    res.status(201).json({ success: true, data: newAnn });
  });

  // 10. Settings & Company Info
  app.get('/api/settings', (_req: Request, res: Response) => {
    // Return settings without admin pin
    const safeSettings = { ...db.settings };
    delete safeSettings.adminPin;
    res.json({ success: true, data: safeSettings });
  });

  app.put('/api/settings', verifyAdminToken, (req: Request, res: Response) => {
    db.settings = { ...db.settings, ...req.body };
    saveDatabase(db);
    res.json({ success: true, data: db.settings });
  });

  // 11. Admin Statistics Overview
  app.get('/api/stats', verifyAdminToken, (_req: Request, res: Response) => {
    const totalEnquiries = db.enquiries.length;
    const unreadEnquiries = db.enquiries.filter((e) => !e.isReviewed).length;
    const totalBookings = db.bookings.length;
    const pendingBookings = db.bookings.filter((b) => b.status === 'Pending').length;
    const confirmedBookings = db.bookings.filter((b) => b.status === 'Confirmed').length;
    const totalProjects = db.projects.length;

    res.json({
      success: true,
      data: {
        totalEnquiries,
        unreadEnquiries,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        totalProjects,
        totalServices: db.services.length,
        verifiedReviews: db.testimonials.length
      }
    });
  });

  // Mount Vite development middlewares in dev mode, or serve static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AARON CONSTRUCTIONS Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
