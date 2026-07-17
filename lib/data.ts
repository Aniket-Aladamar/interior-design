export type Service = {
  slug: string; name: string; short: string; category: "Residential" | "Commercial" | "Specialist";
  overview: string; included: string[]; materials: string[]; swatch: string;
};

export const services: Service[] = [
  { slug: "residential-interior-design", name: "Residential Interior Design", category: "Residential", swatch: "mat-plaster",
    short: "Complete homes, designed room by room around the way you actually live.",
    overview: "A full residence is a single composition. We plan light, circulation, storage and material flow across every room so the home reads as one considered whole — then detail each space down to the shadow gap.",
    included: ["Space planning & layouts", "Material & finish palette", "Custom joinery design", "Lighting design", "Furniture curation", "Site supervision & handover"],
    materials: ["Calacatta Oro marble", "Fumed oak veneer", "Brushed brass", "Lime plaster"] },
  { slug: "villa-interior-design", name: "Luxury Villa Interiors", category: "Residential", swatch: "mat-marble",
    short: "Large-format living with double-height drama and quiet, grounded detail.",
    overview: "Villas reward restraint at scale. We work with volume — double-height voids, long sightlines, courtyard light — and anchor it with natural stone, solid timber and bespoke furniture built for the space.",
    included: ["Architectural interior concept", "Stone & timber specification", "Staircase & feature design", "Landscape-interior transitions", "Home automation planning", "Turnkey execution"],
    materials: ["Travertine", "Teak", "Antique bronze", "Venetian plaster"] },
  { slug: "apartment-interior-design", name: "Apartment Interiors", category: "Residential", swatch: "mat-linen",
    short: "Compact footprints, expanded by planning, light and precise storage.",
    overview: "Great apartments are engineered, not decorated. Every centimetre of storage is drawn, every sightline extended, every finish chosen to carry light deeper into the plan.",
    included: ["Layout optimisation", "Full-height storage systems", "Light amplification strategy", "Modular kitchen & wardrobes", "Loose furniture package", "45–90 day execution"],
    materials: ["Pale oak", "Micro-cement", "Fluted glass", "Woven linen"] },
  { slug: "modular-kitchen-design", name: "Modular Kitchen Design", category: "Specialist", swatch: "mat-walnut",
    short: "Kitchens engineered like instruments — quiet hardware, honest materials.",
    overview: "The kitchen is the most used room in the house and the least forgiving. We combine European hardware, moisture-rated carcasses and stone or engineered surfaces into kitchens that stay precise for decades.",
    included: ["Ergonomic zoning (prep / cook / wash)", "Blum / Hettich hardware", "Quartz, granite or sintered stone tops", "Appliance integration", "Task & ambient lighting", "10-year warranty"],
    materials: ["Sintered stone", "Walnut veneer", "Matte lacquer", "Brushed steel"] },
  { slug: "bedroom-design", name: "Bedroom Design", category: "Residential", swatch: "mat-leather",
    short: "Rooms tuned for rest — layered light, soft acoustics, warm tactility.",
    overview: "Bedrooms are designed for the last hour of the day. We control light in layers, soften acoustics with upholstery and rugs, and keep surfaces calm so the room lowers your heart rate on entry.",
    included: ["Headboard & bed design", "Wardrobe internals", "Blackout & sheer layering", "Bedside lighting scenes", "Upholstery & soft furnishings"],
    materials: ["Bouclé", "Stained ash", "Antique brass", "Wool carpet"] },
  { slug: "living-room-design", name: "Living Room Design", category: "Residential", swatch: "mat-travertine",
    short: "The room that hosts your life — composed, comfortable, unmistakably yours.",
    overview: "The living room carries the identity of the home. We compose seating for real conversation distances, plan media without letting it dominate, and let one or two exceptional pieces do the talking.",
    included: ["Seating & circulation plan", "Feature wall & panelling", "TV / media integration", "Rug & art curation", "Statement lighting"],
    materials: ["Travertine", "Velvet", "Smoked glass", "Aged brass"] },
  { slug: "dining-room-design", name: "Dining Room Design", category: "Residential", swatch: "mat-brass",
    short: "A stage for the daily ritual of eating together.",
    overview: "Dining rooms succeed on proportion: the table to the room, the pendant to the table, the chairs to the people. We get the geometry right, then warm it with material and light.",
    included: ["Table & seating specification", "Pendant lighting design", "Crockery & bar storage", "Wall treatment & mirrors"],
    materials: ["Solid oak", "Marble", "Hand-blown glass", "Linen"] },
  { slug: "bathroom-design", name: "Bathroom Design", category: "Specialist", swatch: "mat-stoneblue",
    short: "Spa-grade bathrooms with hotel precision and home warmth.",
    overview: "Waterproofing, falls, ventilation, stone book-matching — bathrooms are the most technical rooms we build. We sweat the engineering so the finished room feels effortless.",
    included: ["Sanitaryware specification", "Stone & tile design", "Concealed plumbing planning", "Steam / rain shower systems", "Heated & anti-fog details"],
    materials: ["Full-slab porcelain", "Natural stone", "Matte black fittings", "Teak accents"] },
  { slug: "office-interior-design", name: "Office Interiors", category: "Commercial", swatch: "mat-linen",
    short: "Workplaces people choose to come back to.",
    overview: "We design offices around focus and gathering — acoustic zoning, daylight planning, and a material palette that says something true about the company that works there.",
    included: ["Workplace strategy & zoning", "Acoustic design", "Meeting & collaboration suites", "Reception & brand moments", "Ergonomic furniture package"],
    materials: ["Acoustic felt", "Oak", "Micro-cement", "Powder-coated steel"] },
  { slug: "commercial-interiors", name: "Commercial Interiors", category: "Commercial", swatch: "mat-marble",
    short: "Retail, hospitality and clinics — spaces that perform commercially.",
    overview: "Commercial interiors have a job: convert. We design customer journeys, dwell zones and brand-true materials for spaces where the interior is part of the business model.",
    included: ["Customer journey mapping", "Brand-led material palette", "Display & fixture design", "Compliance & licensing support", "Phased fit-out"],
    materials: ["Terrazzo", "Corian", "Brass", "Textured plaster"] },
  { slug: "renovation-turnkey", name: "Renovation & Turnkey", category: "Specialist", swatch: "mat-plaster",
    short: "From demolition to styling — one team, one timeline, one warranty.",
    overview: "Turnkey means you hand us keys and a brief, and we hand back a finished home. Civil work, MEP, joinery, finishes and styling run under one project manager and one accountable contract.",
    included: ["Civil & structural work", "Electrical & plumbing (MEP)", "Complete joinery & finishes", "Deep clean & styling", "Single-point warranty"],
    materials: ["As specified per project"] },
  { slug: "custom-furniture-joinery", name: "Custom Furniture & Joinery", category: "Specialist", swatch: "mat-walnut",
    short: "One-off pieces built in our workshop to millimetre drawings.",
    overview: "When the piece you need doesn't exist, we draw it and build it — dining tables, wardrobes, libraries, vanities — in solid timber and veneer, finished by hand.",
    included: ["Millimetre shop drawings", "Timber & veneer selection", "Hardware specification", "Workshop prototyping", "White-glove installation"],
    materials: ["Solid walnut", "Fumed oak", "Leather inlay", "Brass detailing"] }
];

export type Project = {
  slug: string; name: string; type: string; location: string; area: string; style: string;
  swatch: string; brief: string; concept: string; materials: string[];
  rooms: { name: string; note: string }[]; quote: { text: string; author: string };
};

export const projects: Project[] = [
  { slug: "modern-villa-bangalore", name: "The Stone Courtyard Villa", type: "Villa", location: "Bengaluru", area: "6,800 sq ft", style: "Modern", swatch: "scene-living",
    brief: "A family of five wanted a villa that felt like a resort on weekends and a calm machine on weekdays — with a courtyard at its heart.",
    concept: "We organised the entire plan around a travertine courtyard that pulls daylight into every principal room. Interiors stay quiet — lime plaster, fumed oak, travertine — so the light does the decorating.",
    materials: ["Roman travertine", "Fumed oak", "Lime plaster", "Aged brass", "Handmade terracotta"],
    rooms: [
      { name: "Courtyard & living", note: "Double-height living room opening onto the stone courtyard through 4.2m sliding glazing." },
      { name: "Kitchen", note: "Walnut and sintered-stone kitchen with a 3.6m monolithic island." },
      { name: "Master suite", note: "A suite in three acts — sleep, dress, bathe — divided by fluted glass." },
      { name: "Spa bath", note: "Book-matched travertine wet room with rain and steam systems." }
    ],
    quote: { text: "The house changed how our family spends evenings. Everyone gravitates to the courtyard now.", author: "The Rao family" } },
  { slug: "luxury-apartment-mumbai", name: "Sea-Facing Residence, Worli", type: "Apartment", location: "Mumbai", area: "3,400 sq ft", style: "Luxury", swatch: "scene-night",
    brief: "A collector couple asked for a gallery-calm apartment where the sea view and the art never compete with the interior.",
    concept: "A near-monochrome envelope of plaster and pale stone lets the horizon own the room. Bronze and walnut appear only where the hand touches — handles, rails, table edges.",
    materials: ["Venetian plaster", "Crema Marfil", "Solid walnut", "Patinated bronze", "Silk carpet"],
    rooms: [
      { name: "Living gallery", note: "A 14m uninterrupted wall engineered for rotating artwork." },
      { name: "Dining", note: "A single-slab marble table under a hand-blown glass constellation." },
      { name: "Study", note: "Walnut-lined library with concealed AV and blackout for screenings." }
    ],
    quote: { text: "Guests go quiet when they walk in. That was exactly the brief.", author: "Private client, Worli" } },
  { slug: "minimal-penthouse-delhi", name: "The Quiet Penthouse", type: "Apartment", location: "New Delhi", area: "5,200 sq ft", style: "Minimal", swatch: "scene-kitchen",
    brief: "A young founder wanted radical calm — a home with almost nothing visible, and everything within reach.",
    concept: "Every wall is storage. Handle-less oak panelling conceals wardrobes, media, bar and even doors, leaving rooms of pure proportion, daylight and three materials.",
    materials: ["Pale riven oak", "Micro-cement", "Honed limestone"],
    rooms: [
      { name: "Living plane", note: "One 22m continuous oak wall from entry to terrace." },
      { name: "Kitchen", note: "A kitchen that disappears — pocketing doors close over the entire working wall." }
    ],
    quote: { text: "It's the first home where my mind is actually quiet.", author: "A. Mehta" } },
  { slug: "scandinavian-home-pune", name: "Hygge House", type: "Apartment", location: "Pune", area: "2,100 sq ft", style: "Scandinavian", swatch: "scene-arrival",
    brief: "A design-loving couple returning from Copenhagen wanted honest Scandinavian warmth adapted for Indian light and living.",
    concept: "Whitened ash, wool, paper lanterns and generous window seats — tuned with deeper tones and shade strategies for the harsher sun.",
    materials: ["Whitened ash", "Wool bouclé", "Paper & linen shades", "Matte ceramic"],
    rooms: [
      { name: "Window bay", note: "A 3m upholstered window seat with hidden storage — the most used 'room' in the house." },
      { name: "Kids' loft", note: "A play loft in ash with a climbing wall and reading nest." }
    ],
    quote: { text: "It feels like Copenhagen with better mangoes.", author: "S. & J. Kulkarni" } },
  { slug: "classic-residence-hyderabad", name: "The Heritage Residence", type: "Villa", location: "Hyderabad", area: "8,900 sq ft", style: "Traditional", swatch: "scene-suite",
    brief: "Three generations under one roof asked for classic Indian grandeur without the heaviness.",
    concept: "Traditional geometry — jaali screens, brass inlay, carved teak — redrawn at a lighter weight, in a paler palette, with modern climate and lighting systems hidden inside.",
    materials: ["Carved teak", "Brass inlay", "Makrana marble", "Hand-knotted silk"],
    rooms: [
      { name: "Formal court", note: "Double-height durbar-inspired court with laser-cut brass jaali." },
      { name: "Prayer room", note: "White marble sanctum with concealed cove lighting and natural ventilation." }
    ],
    quote: { text: "Our parents see tradition. Our children see beauty. Everyone sees home.", author: "The Reddy family" } },
  { slug: "boutique-office-bangalore", name: "Studio for a Venture Firm", type: "Office", location: "Bengaluru", area: "4,600 sq ft", style: "Contemporary", swatch: "scene-spa",
    brief: "A venture fund wanted an office that felt like a members' club — a place founders want to be invited to.",
    concept: "Dark oak, leather and stone replace the startup-office cliché. A central bar-library anchors the plan; meeting rooms read as private salons.",
    materials: ["Smoked oak", "Saddle leather", "Nero Marquina", "Acoustic felt"],
    rooms: [
      { name: "Bar library", note: "A 9m oak bar doubles as the all-hands stage and evening lounge." },
      { name: "Salon rooms", note: "Four acoustically-isolated salons, each in a different single material." }
    ],
    quote: { text: "Founders now ask to take meetings at our office. That's the ROI.", author: "Managing Partner" } }
];

export const cities = [
  { slug: "interior-designers-bangalore", city: "Bengaluru", state: "Karnataka", note: "From Indiranagar heritage homes to Whitefield villas, our Bengaluru studio has delivered 180+ residences across the city.", areas: ["Indiranagar", "Whitefield", "Koramangala", "Hebbal", "Sarjapur"] },
  { slug: "interior-designers-mumbai", city: "Mumbai", state: "Maharashtra", note: "Sea-facing apartments, heritage renovations and compact-plan mastery — designed for Mumbai's light, salt air and square footage.", areas: ["Worli", "Bandra", "Powai", "Lower Parel", "Juhu"] },
  { slug: "interior-designers-delhi", city: "New Delhi", state: "Delhi NCR", note: "Farmhouses, builder floors and penthouses across Delhi NCR, engineered for the extremes of Delhi summers and winters.", areas: ["Vasant Vihar", "Gurugram", "Noida", "Greater Kailash", "Chattarpur"] },
  { slug: "interior-designers-hyderabad", city: "Hyderabad", state: "Telangana", note: "Villas in Kokapet and Jubilee Hills, apartments in the Financial District — classic and contemporary work across the city.", areas: ["Jubilee Hills", "Kokapet", "Gachibowli", "Banjara Hills", "Kompally"] },
  { slug: "interior-designers-chennai", city: "Chennai", state: "Tamil Nadu", note: "Coastal-climate detailing, courtyard revivals and modern apartments — designed for Chennai homes and Chennai weather.", areas: ["Adyar", "ECR", "Anna Nagar", "Nungambakkam", "OMR"] },
  { slug: "interior-designers-pune", city: "Pune", state: "Maharashtra", note: "From Koregaon Park apartments to hillside villas, we bring workshop-built joinery and turnkey delivery to Pune.", areas: ["Koregaon Park", "Baner", "Kalyani Nagar", "Hinjewadi", "Kothrud"] }
];

export const posts = [
  { slug: "quiet-luxury-interiors", title: "Quiet Luxury: Why the Best Rooms Whisper", category: "Luxury Interiors", read: "7 min", author: "Meera Krishnan", excerpt: "The most expensive-feeling rooms rarely announce themselves. Here's the grammar of restraint.", body: ["Walk into a truly luxurious room and the first thing you notice is what's missing: noise. No competing finishes, no gratuitous gold, no furniture shouting for attention. Quiet luxury is not minimalism — rooms can be layered and warm — it is discipline about what earns its place.", "Three moves do most of the work. First, a restricted palette: two dominant materials, one accent, repeated everywhere so the eye reads the home as a single thought. Second, weight where the hand goes — solid doors, heavy hardware, stone thresholds. People remember what they touch far longer than what they see. Third, light in layers rather than lumens: a room lit at three heights always outclasses a bright one.", "The paradox of quiet luxury is that it is harder, not easier. When there are only three materials, each junction between them is on display. That is why the finest rooms are really exercises in craftsmanship — the luxury is in the shadow gap."],
    pull: "People remember what they touch far longer than what they see." },
  { slug: "marble-guide-india", title: "A Buyer's Guide to Marble in Indian Homes", category: "Material Guides", read: "9 min", author: "Arjun Nair", excerpt: "Calacatta, Statuario, Makrana — what actually matters when choosing stone, and where each belongs.", body: ["Marble is geology you live with. Every slab is a one-off, which is exactly why buying it well matters — the slab you approve should be the slab that arrives, so always select from the actual lot, never from a sample chip.", "For kitchens, think hard before choosing marble at all: it etches with lemon and wine. Sintered stone or granite gives the look with none of the anxiety. Marble belongs where it can age gracefully — foyers, bathrooms, feature walls, tables that are allowed a patina.", "Book-matching — mirroring consecutive slabs so the veining forms a symmetric figure — is the single highest-impact move in stone. It costs planning, not just money: the fabricator needs the design intent before cutting begins."],
    pull: "Every slab is a one-off. Approve the slab, not a sample chip." },
  { slug: "lighting-layers", title: "The Three-Layer Rule of Lighting Design", category: "Space Planning", read: "6 min", author: "Meera Krishnan", excerpt: "Ambient, task, accent — the framework that turns bright rooms into beautiful ones.", body: ["Most homes are over-lit and under-designed. The fix is a framework older than LEDs: every room needs three layers. Ambient light sets the base — ideally indirect, from coves or bounced sources. Task light serves the work — the chopping board, the reading chair, the mirror. Accent light creates the mood — grazing a stone wall, washing a painting, pooling under a shelf.", "The most common mistake in Indian homes is a single central ceiling source per room. It flattens faces, kills texture and makes evenings feel like offices. Move light to the walls and the room immediately gains depth.", "Put everything on scenes. 'Evening', 'dinner', 'movie', 'goodnight' — four presets used daily beat forty circuits used never."],
    pull: "Move light to the walls and the room immediately gains depth." },
  { slug: "small-apartment-planning", title: "Planning a 2BHK Like a 4BHK", category: "Space Planning", read: "8 min", author: "Arjun Nair", excerpt: "Storage walls, borrowed light and furniture that earns its footprint — the compact-plan playbook.", body: ["Small homes fail in centimetres, not metres. The playbook: push storage to full height on the fewest possible walls, keep the floor visible (legs on furniture, wall-hung vanities), and borrow light between rooms with fluted glass or internal windows.", "Choose furniture that earns its footprint twice — an ottoman that stores linen, a dining bench that seats five where three chairs sat, a desk that folds into the wardrobe wall.", "Above all, resist the urge to shrink everything. One generous sofa beats two mean ones; one proper dining table beats a breakfast counter plus a folding table. Small homes need fewer, better decisions."],
    pull: "Small homes fail in centimetres, not metres." },
  { slug: "colour-psychology-home", title: "Colour Psychology, Room by Room", category: "Color Psychology", read: "7 min", author: "Devika Shah", excerpt: "What warm neutrals, deep greens and clay tones actually do to the people living with them.", body: ["Colour in homes works at the level of nervous systems, not trends. Warm neutrals — bone, sand, clay — lower visual stimulation and make rooms feel safe; that's why they dominate bedrooms and living rooms in our work. Deep greens and blue-greys read as restorative and suit studies and libraries. Saturated colour belongs where you pass through, not where you dwell: powder rooms, bar corners, entry niches.", "The most reliable finding: people overestimate how much colour they want and underestimate how long they'll live with it. Paint is cheap to change; upholstery, stone and joinery are not. Put personality in the changeable layer.", "Finally, test at home, at night. Every colour is a different colour under your lighting."],
    pull: "Put personality in the changeable layer." },
  { slug: "modular-kitchen-mistakes", title: "Seven Modular Kitchen Mistakes We Keep Fixing", category: "Kitchen Ideas", read: "8 min", author: "Arjun Nair", excerpt: "Hardware that fails, corners that die, islands that block — and how to avoid all of it.", body: ["After two hundred kitchens, the same seven mistakes keep appearing. The worst: saving on hardware. Hinges and runners are the moving parts of a kitchen; everything else is a box. Specify soft-close European hardware or budget to replace everything in five years.", "Dead corners come second — the L-junction that swallows pots forever. Le-Mans units and magic corners exist; use them or design the corner out. Third, islands in kitchens that can't afford them: an island needs a metre of clearance on every side, or it's an obstacle wearing stone.", "The rest: too few sockets, no task lighting over the counter, tall units that block the room's only window, and finishes chosen from a catalogue rather than under the home's actual light."],
    pull: "Hinges and runners are the moving parts of a kitchen; everything else is a box." }
];

export const testimonials = [
  { name: "The Rao Family", project: "Stone Courtyard Villa, Bengaluru", stars: 5, text: "AURA ran our 6,800 sq ft villa like a Swiss watch — 11 months, zero surprises, and a home that guests refuse to leave." },
  { name: "A. Mehta", project: "Penthouse, New Delhi", stars: 5, text: "I asked for radical calm. They delivered a home where every single thing has a place, and nothing asks for attention." },
  { name: "Private Client", project: "Sea-Facing Residence, Mumbai", stars: 5, text: "They understood that the sea and the art were the design. The restraint they showed is the rarest thing in this industry." },
  { name: "S. & J. Kulkarni", project: "Hygge House, Pune", stars: 5, text: "Weekly photo updates, a live budget sheet, and a handover day that felt like a film premiere. Worth every rupee." },
  { name: "Managing Partner", project: "Venture Studio, Bengaluru", stars: 5, text: "Our office became a recruiting tool. Candidates mention it in interviews." },
  { name: "The Reddy Family", project: "Heritage Residence, Hyderabad", stars: 5, text: "Three generations, one house, no compromises. They listened to my mother as carefully as to my daughter." }
];

export const faqs = [
  { q: "How long does a full home take?", a: "A 2–3BHK apartment typically runs 90–120 days from design sign-off to handover. Villas and renovations run 6–12 months depending on civil work. You receive a dated schedule before we begin, and a live tracker during execution." },
  { q: "What does interior design cost?", a: "Apartments generally range from ₹2,000–3,500 per sq ft for premium turnkey work; villas and luxury projects from ₹3,500 upward depending on materials. Our cost calculator gives an instant estimate, and every proposal is itemised line by line." },
  { q: "What is your design process?", a: "Five stages: Listen (briefing & site study), Concept (moodboards, layouts, 3D views), Detail (working drawings, material board, itemised BOQ), Build (workshop production and site execution with weekly reports), and Handover (deep clean, styling, warranty documentation)." },
  { q: "Do you handle civil work and execution?", a: "Yes — we are a turnkey studio. Demolition, electrical, plumbing, HVAC, joinery, finishes and styling run under one project manager and one contract, so there is a single accountable party." },
  { q: "Can I choose my own materials?", a: "Absolutely. We take clients to select actual stone slabs, veneer lots and fabrics. If you have materials you love, we design around them; if not, we shortlist three options per surface with samples you can hold." },
  { q: "What warranty do you provide?", a: "Ten years on modular joinery, five years on site-built woodwork, and one year of free post-handover support visits. Hardware carries manufacturer warranties which we register on your behalf." },
  { q: "Do you work outside your studio cities?", a: "We currently deliver in Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai and Pune. For exceptional projects elsewhere, our design team travels; execution depends on partner availability." }
];

export const quizResults = {
  "modern-luxury": { name: "Modern Luxury", desc: "You're drawn to precision, stone, bronze and drama in controlled doses. Statement pieces, calm envelopes.", services: ["villa-interior-design", "living-room-design", "custom-furniture-joinery"] },
  "warm-minimal": { name: "Warm Minimal", desc: "Less, but softer. Pale timber, plaster, linen — rooms that hold you without clutter.", services: ["apartment-interior-design", "bedroom-design", "modular-kitchen-design"] },
  "contemporary-calm": { name: "Contemporary Calm", desc: "Current but not trendy. Balanced palettes, natural light, comfortable modern furniture.", services: ["residential-interior-design", "living-room-design", "bathroom-design"] },
  "classic-elegance": { name: "Classic Elegance", desc: "Craft, symmetry and heritage detail — mouldings, marble and pieces made to be inherited.", services: ["villa-interior-design", "dining-room-design", "custom-furniture-joinery"] },
  "scandinavian-serenity": { name: "Scandinavian Serenity", desc: "Honest materials, functional beauty, hygge. Light woods, wool, and daylight as the main event.", services: ["apartment-interior-design", "bedroom-design", "renovation-turnkey"] },
  "bold-statement": { name: "Bold Statement", desc: "Colour, texture and personality. Your home should be unmistakably yours — we'll make it disciplined, not loud.", services: ["residential-interior-design", "living-room-design", "commercial-interiors"] }
} as const;

export const stats = [
  { value: "480+", label: "Homes delivered" },
  { value: "12", label: "Years of practice" },
  { value: "6", label: "Cities" },
  { value: "10 yr", label: "Joinery warranty" }
];
