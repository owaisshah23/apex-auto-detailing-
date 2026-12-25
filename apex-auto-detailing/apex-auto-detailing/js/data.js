/* Apex Auto Studio — Structured Catalog & App Data */
window.APEX_DATA = {
  brand: {
    name: "Apex Auto Studio",
    tagline: "Precision Automotive Detailing, Ceramic Coating & PPF",
    phone: "(415) 890-4420",
    phoneHref: "tel:+14158904420",
    email: "concierge@apexautostudio.com",
    address: "742 Harrison Street, Bay 4, San Francisco, CA 94107",
    hours: [
      { days: "Mon – Fri", time: "8:00 AM – 6:30 PM" },
      { days: "Saturday", time: "9:00 AM – 5:00 PM" },
      { days: "Sunday", time: "By Private Appointment" }
    ],
    serviceAreas: [
      "SoMa & Downtown",
      "Marina District",
      "Pacific Heights",
      "Presidio",
      "Burlingame",
      "San Mateo",
      "Palo Alto",
      "Marin County"
    ]
  },

  vehicleTypes: [
    { id: "coupe", label: "Coupe / Sedan", desc: "2-door & 4-door cars", multiplier: 1.0, timeDelta: 0 },
    { id: "suv", label: "SUV / Crossover", desc: "Mid-size & 2-row SUVs", multiplier: 1.18, timeDelta: 1 },
    { id: "truck", label: "Truck / 3-Row / Van", desc: "Full-size pickups & vans", multiplier: 1.32, timeDelta: 1.5 },
    { id: "exotic", label: "Exotic / Supercar", desc: "Bespoke soft-paint care", multiplier: 1.45, timeDelta: 2 }
  ],

  services: [
    {
      id: "exterior",
      category: "Detailing",
      title: "Exterior Detailing",
      subtitle: "Deep decontamination & mirror gloss",
      startingPrice: 179,
      duration: "2.5 – 3.5 hrs",
      image: "assets/images/foam-wash.jpg",
      summary: "A surgical multi-stage hand wash that safely strips embedded road film, iron fallout, and tar without inducing micro-marring.",
      features: [
        "pH-neutral snow foam pre-soak & contact wash",
        "Chemical iron fallout & tar decontamination",
        "Fine-grade clay bar glass-smooth surface prep",
        "Wheel barrels, brake calipers & fender wells",
        "Door jambs, fuel door & trim cleaning",
        "6-month SiO2 hydrophobic paint sealant"
      ]
    },
    {
      id: "interior",
      category: "Detailing",
      title: "Interior Restoration",
      subtitle: "Steam sanitization & leather revival",
      startingPrice: 219,
      duration: "3 – 4.5 hrs",
      image: "assets/images/interior-detail.jpg",
      summary: "Restore that factory-matte, zero-grease cabin feel using dry vapor steam, pH-balanced leather nourishment, and hot-water extraction.",
      features: [
        "Deep crevice air-purge & full cabin vacuum",
        "Hot-water carpet & upholstery extraction",
        "Gentle leather deep-clean & satin conditioning",
        "280°F vapor steam sanitization on touchpoints",
        "Alcantara & suede safe enzymatic care",
        "Streak-free interior glass & UV matte dressing"
      ]
    },
    {
      id: "correction",
      category: "Restoration",
      title: "Paint Correction",
      subtitle: "Swirl, hologram & scratch removal",
      startingPrice: 549,
      duration: "8 – 16 hrs",
      image: "assets/images/paint-correction.jpg",
      summary: "Ultrasonic paint-depth mapping followed by precision machine compounding and jeweling to erase 60–95% of swirls, haze, and oxidation.",
      features: [
        "Panel-by-panel ultrasonic micron depth reading",
        "1-stage gloss enhancement or 2-stage correction",
        "Wet-sanding option for deep isolated scratches",
        "Dedicated Scangrip color-match swirl inspection",
        "IPA panel wipe to expose true bare clear coat",
        "Required prep foundation before ceramic or PPF"
      ]
    },
    {
      id: "ceramic",
      category: "Protection",
      title: "Ceramic Coating",
      subtitle: "3, 5 & 9-Year 9H glass armor",
      startingPrice: 899,
      duration: "1 – 2 days",
      image: "assets/images/ceramic-coating.jpg",
      summary: "Semi-permanent nano-ceramic and graphene chemistry that bonds to your clear coat for extreme gloss, chemical resistance, and effortless washing.",
      features: [
        "Certified Gtechniq & CarPro Pro installer",
        "Includes 1-stage machine polish prep",
        "UV, bird-dropping & acid-rain resistance",
        "Extreme hydrophobic self-cleaning beading",
        "Optional glass, wheel face & caliper add-on",
        "Written 3, 5, or 9-year transferable warranty"
      ]
    },
    {
      id: "ppf",
      category: "Protection",
      title: "Paint Protection Film",
      subtitle: "Self-healing rock-chip shield",
      startingPrice: 1299,
      duration: "2 – 4 days",
      image: "assets/images/ppf-install.jpg",
      summary: "Optically invisible 8-mil XPEL Ultimate Plus gloss or Stealth satin polyurethane film engineered to self-heal light marks and stop stone chips.",
      features: [
        "Computer-cut templates with wrapped tucked edges",
        "High-impact Front, Track Pack or Full Body",
        "Gloss enhancement or factory satin conversion",
        "Heat-activated self-healing top coat",
        "Non-yellowing 10-year manufacturer warranty",
        "Climate-controlled dust-filtered install bay"
      ]
    },
    {
      id: "wheels",
      category: "Specialty",
      title: "Wheels, Calipers & Trim",
      subtitle: "High-temp brake-dust repulsion",
      startingPrice: 299,
      duration: "4 – 6 hrs",
      image: "assets/images/mirror-hood.jpg",
      summary: "Wheels endure extreme heat and corrosive brake dust. We deep-clean, decon, and seal barrels, spokes, and calipers with high-temp ceramic.",
      features: [
        "Full wheels-off deep decontamination option",
        "Iron & baked-on brake dust extraction",
        "High-temp 1,400°F ceramic wheel & caliper coat",
        "Satin matte tire dressing (zero sling)",
        "Faded exterior black plastic trim restoration",
        "Exhaust tip machine metal polishing"
      ]
    },
    {
      id: "engine",
      category: "Specialty",
      title: "Engine Bay Detail",
      subtitle: "OEM satin presentation",
      startingPrice: 149,
      duration: "1.5 – 2 hrs",
      image: "assets/images/engine-bay.jpg",
      summary: "Safe low-pressure degreasing, sensitive electronics masking, steam cleaning, and anti-static OEM satin protection for every hose and cover.",
      features: [
        "Masking of alternator, sensors & open intakes",
        "Biodegradable citrus degrease & soft agitation",
        "Low-pressure rinse & forced filtered-air dry",
        "Carbon fiber & painted engine cover polish",
        "Non-greasy anti-static satin rubber dressing",
        "Ideal for collector inspections & resale"
      ]
    },
    {
      id: "tint",
      category: "Protection",
      title: "Ceramic Window Tint",
      subtitle: "98% infrared heat & UV rejection",
      startingPrice: 349,
      duration: "2.5 – 4 hrs",
      image: "assets/images/ppf-install.jpg",
      summary: "Nano-ceramic optical window films that slash cabin heat, block 99.9% of harmful UV rays, and preserve your leather with zero signal interference.",
      features: [
        "Multiple VLT shades from crystal-clear 70% to 5%",
        "Blocks up to 98% of solar infrared heat",
        "Zero metallic interference (GPS/5G safe)",
        "Precision computer-plotted micro-edges",
        "Protects dash & leather from sun fading",
        "Lifetime bubble, peel & purple-fade warranty"
      ]
    }
  ],

  packages: [
    {
      id: "essential",
      name: "Essential Refresh",
      badge: "Maintenance",
      basePrice: 249,
      baseHours: 3.5,
      tagline: "Complete inside-out reset for daily drivers kept in good condition.",
      popular: false,
      inclusions: [
        "Foam pre-soak & two-bucket hand wash",
        "Wheels, tires & wheel wells deep cleaned",
        "Clay towel decontamination",
        "3-month SiO2 spray sealant",
        "Full interior vacuum & crevice blowout",
        "Wipe-down & UV matte interior dressing",
        "Crystal-clear interior & exterior glass"
      ]
    },
    {
      id: "signature",
      name: "Signature Full Detail",
      badge: "Most Popular",
      basePrice: 449,
      baseHours: 6,
      tagline: "Our flagship deep restoration inside and out, bringing back that showroom glow.",
      popular: true,
      inclusions: [
        "Everything in Essential Refresh",
        "Iron fallout & tar chemical decon",
        "6-month polymer ceramic gloss sealant",
        "280°F steam sanitization on all surfaces",
        "Carpet & fabric hot-water extraction",
        "Leather deep-clean & satin conditioning",
        "Door jambs, trunk seal & satin tire finish",
        "1-stage headlight clarity polish"
      ]
    },
    {
      id: "showpiece",
      name: "Showpiece Correction",
      badge: "Enthusiast Choice",
      basePrice: 899,
      baseHours: 12,
      tagline: "Eliminate swirls, haze & wash marks for dramatic liquid-mirror paint clarity.",
      popular: false,
      inclusions: [
        "Full Exterior Decon + Clay Bar Prep",
        "Ultrasonic paint-thickness mapping report",
        "1–2 Stage Machine Paint Correction (up to 85%)",
        "3-Year 9H Ceramic Paint Coating",
        "Signature Full Interior Restoration",
        "Hydrophobic windshield rain coating",
        "Before & after digital studio photo report"
      ]
    },
    {
      id: "armor",
      name: "Ultimate Armor Suite",
      badge: "Concours Level",
      basePrice: 1899,
      baseHours: 24,
      tagline: "Maximum protection & perfection with multi-stage correction, ceramic & film prep.",
      popular: false,
      inclusions: [
        "Multi-stage paint correction (up to 95% defect-free)",
        "5-Year Flagship Dual-Layer Ceramic Coating",
        "Full Interior Leather & Fabric Ceramic Shield",
        "Wheels-off high-temp ceramic wheel & caliper coat",
        "All exterior glass ceramic protection",
        "Engine bay OEM satin detail",
        "Complimentary 6-month wellness inspection"
      ]
    }
  ],

  addOns: [
    { id: "pet-hair", name: "Pet Hair Removal", price: 65, hours: 0.75, desc: "Deep rubber brush & compressed air extraction" },
    { id: "engine-bay", name: "Engine Bay Detail", price: 119, hours: 1, desc: "Degrease, steam & satin OEM dressing" },
    { id: "headlights", name: "Headlight Restoration", price: 95, hours: 0.75, desc: "Multi-grit sand, compound & UV seal" },
    { id: "ozone", name: "Odor / Ozone Treatment", price: 89, hours: 1, desc: "Neutralizes smoke, mildew & food odors" },
    { id: "glass-coat", name: "Windshield Ceramic Coat", price: 79, hours: 0.5, desc: "2-year rain repellent for all glass" },
    { id: "wheel-coat", name: "Wheel Face Ceramic Coat", price: 189, hours: 1.5, desc: "High-temp brake dust shield on 4 wheels" },
    { id: "touchup", name: "Rock-Chip Paint Touch-Up", price: 129, hours: 1, desc: "OEM color-matched chip fill (up to 8 chips)" },
    { id: "mobile", name: "Mobile Valet Service", price: 49, hours: 0, desc: "On-site DI water & power van at your home/office" }
  ],

  comparisons: [
    {
      id: "swirls",
      label: "Paint Swirl Removal",
      vehicle: "2023 Porsche 911 Carrera GTS",
      service: "2-Stage Paint Correction + 5-Yr Ceramic",
      image: "assets/images/mirror-hood.jpg",
      beforeLabel: "Before — Swirls & Haze",
      afterLabel: "After — 95% Mirror Clarity",
      beforeClass: "fx-swirls",
      note: "Removed heavy automatic car-wash swirl marks, dull clear-coat oxidation, and water-spot etching across 14 panels.",
      metrics: [
        { label: "Gloss Units", value: "98 GU" },
        { label: "Defect Removal", value: "94%" },
        { label: "Time Invested", value: "16 hrs" }
      ]
    },
    {
      id: "interior",
      label: "Leather & Cabin Revival",
      vehicle: "2022 Aston Martin Vantage",
      service: "Deep Interior Restoration + Leather Shield",
      image: "assets/images/interior-detail.jpg",
      beforeLabel: "Before — Oil Sheen & Wear",
      afterLabel: "After — Factory Matte Satin",
      beforeClass: "fx-interior",
      note: "Stripped accumulated body oils and glossy silicone dressings from stitched leather and matte carbon trim.",
      metrics: [
        { label: "Steam Temp", value: "280°F" },
        { label: "Finish", value: "OEM Matte" },
        { label: "Time Invested", value: "5 hrs" }
      ]
    },
    {
      id: "engine",
      label: "Engine Bay Restoration",
      vehicle: "2024 BMW M3 Competition",
      service: "Engine Bay Detail & Carbon Polish",
      image: "assets/images/engine-bay.jpg",
      beforeLabel: "Before — Dust & Grease Film",
      afterLabel: "After — Concours Clean",
      beforeClass: "fx-engine",
      note: "Masked sensitive harnesses, gently lifted baked-on grime, and dressed rubber lines with anti-static satin protectant.",
      metrics: [
        { label: "Safe Method", value: "Low-PSI" },
        { label: "Residue", value: "Zero Grease" },
        { label: "Time Invested", value: "2 hrs" }
      ]
    }
  ],

  gallery: [
    {
      id: "g1",
      category: "PPF",
      title: "Satin Stealth Full-Body Armor",
      image: "assets/images/ppf-install.jpg",
      vehicle: "2024 Ferrari F8 Tributo (Grigio Titanio)",
      service: "Full-Body XPEL Stealth Satin PPF & Ceramic Tint",
      hours: "38 Hours",
      product: "XPEL Stealth 8-mil + XR Plus",
      notes: "Transformed factory gloss grey into a seamless liquid-satin finish with every panel edge tucked."
    },
    {
      id: "g2",
      category: "Ceramic Coating",
      title: "Extreme Hydrophobic Beading",
      image: "assets/images/ceramic-coating.jpg",
      vehicle: "2023 Audi RS6 Avant (Mythos Black)",
      service: "5-Year 9H Graphene Ceramic Suite",
      hours: "18 Hours",
      product: "CarPro CQuartz Finest",
      notes: "High contact-angle hydrophobic beads repel mud, pollen, and mineral-heavy rain instantly."
    },
    {
      id: "g3",
      category: "Paint Correction",
      title: "Multi-Stage Machine Polishing",
      image: "assets/images/paint-correction.jpg",
      vehicle: "2022 BMW M4 Competition (Black Sapphire)",
      service: "2-Stage Rotary & DA Paint Correction",
      hours: "16 Hours",
      product: "Rupes BigFoot + Koch-Chemie",
      notes: "Eliminated dealership buffer trails and restored deep liquid flake pop under calibrated LED lighting."
    },
    {
      id: "g4",
      category: "Interior",
      title: "Grand Tourer Carbon & Leather Cabin",
      image: "assets/images/interior-detail.jpg",
      vehicle: "2023 Aston Martin Vantage",
      service: "Signature Interior Restoration + Leather Coat",
      hours: "6 Hours",
      product: "Colourlock + Gtechniq L1",
      notes: "Matte leather nourishment with zero greasy shine, plus dye-transfer barrier for bolstered seats."
    },
    {
      id: "g5",
      category: "Ceramic Coating",
      title: "pH-Neutral Snow Foam Decontamination",
      image: "assets/images/foam-wash.jpg",
      vehicle: "2024 BMW X5 M60i (Skyscraper Grey)",
      service: "Signature Full Detail & Maintenance Wash",
      hours: "5.5 Hours",
      product: "Koch-Chemie Gsf Gentle Foam",
      notes: "Thick clingy foam encapsulates abrasive road grit prior to any contact wash mitt touching the paint."
    },
    {
      id: "g6",
      category: "Interior",
      title: "Concours Carbon Engine Bay Finish",
      image: "assets/images/engine-bay.jpg",
      vehicle: "Collector Performance Build",
      service: "Engine Bay Steam & Satin Carbon Detail",
      hours: "2.5 Hours",
      product: "Koch-Chemie MotorPlast",
      notes: "Dust-free factory satin sheen with dry vapor cleaning safe for modern electronics."
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Digital Inspection & Paint Gauge",
      desc: "We inspect every panel under calibrated Scangrip color-match lights and log clear-coat micron readings to guarantee safe correction."
    },
    {
      num: "02",
      title: "Snow Foam & Contact Wash",
      desc: "Thick pH-neutral foam softens road grime before a filtered deionized two-bucket hand wash safely cleans every curve, emblem, and arch."
    },
    {
      num: "03",
      title: "Iron, Tar & Clay Decon",
      desc: "Chemical iron fallout dissolvers and ultra-fine clay bars pull out embedded rail dust, brake particles, and industrial sap."
    },
    {
      num: "04",
      title: "Precision Paint Correction",
      desc: "Dual-action polishers with tailored pad-and-polish pairings erase swirl marks, water spots, and micro-marring for razor-sharp reflections."
    },
    {
      num: "05",
      title: "Ceramic / PPF Armor Install",
      desc: "In our dust-filtered bay, nano-ceramic coatings or self-healing PPF are laid meticulously and cured under optimal humidity and IR heat."
    },
    {
      num: "06",
      title: "Final QC & Client Walkaround",
      desc: "Every seam, glass edge, and wheel barrel is verified before we hand over your care kit, warranty card, and before/after photo report."
    }
  ],

  memberships: [
    {
      id: "biweekly",
      name: "Bi-Weekly Concierge",
      monthlyPrice: 169,
      visits: "2 visits / month",
      idealFor: "Daily drivers & black paint enthusiasts",
      features: [
        "Hand foam wash & DI spotless rinse",
        "Wheels, tires & wheel wells satin finish",
        "Express interior vacuum & dust purge",
        "SiO2 gloss booster spray every visit",
        "Mobile or studio appointment priority"
      ]
    },
    {
      id: "monthly",
      name: "Monthly Preserve",
      monthlyPrice: 119,
      visits: "1 visit / month",
      popular: true,
      idealFor: "Garage-kept & ceramic-coated vehicles",
      features: [
        "Full ceramic-safe maintenance wash",
        "Interior wipe-down, glass & vacuum",
        "Leather spot cleaning & UV touch-up",
        "Quarterly iron decon topper",
        "10% off add-on services & coatings"
      ]
    },
    {
      id: "quarterly",
      name: "Seasonal Detail Club",
      monthlyPrice: 89,
      visits: "1 deep detail / quarter",
      idealFor: "Weekend cars & year-round protection",
      features: [
        "Full interior & exterior reset 4x/year",
        "6-month polymer sealant renewal",
        "Deep carpet spot & steam refresh",
        "Warranty compliance checkup included",
        "15% off PPF, tint & paint correction"
      ]
    }
  ],

  reviews: [
    {
      name: "Marcus Vance",
      vehicle: "2024 Porsche 911 GT3",
      service: "Full Front PPF + 5-Yr Ceramic",
      rating: 5,
      date: "2 weeks ago",
      quote: "The tucked edges on the PPF are literally invisible even from six inches away. My jet black paint looks deeper and wetter than the day it rolled off the showroom floor."
    },
    {
      name: "Elena Rostova",
      vehicle: "2023 Range Rover Sport",
      service: "Signature Full Detail",
      rating: 5,
      date: "1 month ago",
      quote: "Between two golden retrievers and weekend Tahoe trips, I thought the tan leather was ruined. Apex got out every hair and coffee mark—and left the cabin matte and fresh, not oily."
    },
    {
      name: "David Chen",
      vehicle: "2023 Tesla Model S Plaid",
      service: "2-Stage Correction + Ceramic",
      rating: 5,
      date: "1 month ago",
      quote: "Tesla paint is notoriously soft and arrived with dealership swirls everywhere. Their micron depth readings and Scangrip walkaround showed real craftsmanship. Rain sheets right off now."
    },
    {
      name: "Sophia Al-Mansoor",
      vehicle: "2022 Mercedes-AMG G63",
      service: "Ultimate Armor Suite",
      rating: 5,
      date: "2 months ago",
      quote: "Booked the mobile valet for a maintenance wash after my ceramic install. Their van showed up with deionized water, quiet power, and treated my G-Wagon like museum art."
    },
    {
      name: "Jordan Patel",
      vehicle: "2021 BMW M3 Competition",
      service: "Engine Bay + Wheels Ceramic",
      rating: 5,
      date: "2 months ago",
      quote: "M brake dust used to ruin my wheels in two days. After the wheels-off ceramic coating, brake dust hoses right off. Worth every single penny."
    },
    {
      name: "Hannah Lindqvist",
      vehicle: "2023 Rivian R1S",
      service: "Ceramic Window Tint + Interior",
      rating: 5,
      date: "3 months ago",
      quote: "The ceramic tint dropped cabin heat noticeably on summer commutes and the glass clarity at night is superb. Transparent pricing with zero upsell pressure."
    }
  ],

  aftercare: [
    {
      title: "First 7 Days After Ceramic Coating",
      tips: [
        "Avoid washing the vehicle or using any chemicals for at least 7 days while the coating fully cross-links.",
        "If rain or bird droppings land on the paint, gently pat dry with a clean plush microfiber towel—never rub.",
        "Keep the vehicle parked away from automatic sprinklers to prevent mineral water spots during initial cure."
      ]
    },
    {
      title: "Safe Two-Bucket Hand Wash Method",
      tips: [
        "Always wash in the shade on cool panels using a pH-neutral ceramic-safe shampoo (never dish soap or wax-infused washes).",
        "Use separate mitts for upper paint and lower rockers/wheels, rinsing in a grit-guard bucket after every panel.",
        "Dry with a plush twisted-loop drying towel or touchless filtered air blower to prevent wash marring."
      ]
    },
    {
      title: "Maintaining PPF & Satin Stealth Film",
      tips: [
        "Never apply abrasive polishes, waxes with fillers, or solvent degreasers on matte/satin stealth films.",
        "Avoid aiming high-pressure washer nozzles directly within 12 inches of film seams or badge cutouts.",
        "Schedule a quick annual decon inspection with our studio to keep hydrophobic beading performing like day one."
      ]
    }
  ],

  faqs: [
    {
      q: "How long does a full detail or ceramic coating take?",
      a: "An Essential Refresh takes 2.5 to 4 hours. A Signature Full Detail takes 5 to 7 hours. Paint Correction and Ceramic Coating packages require 1 to 2 full days so coatings can properly bond and cure indoors. Full-body PPF typically takes 3 to 4 days."
    },
    {
      q: "Do you offer mobile detailing, or do I have to bring my car in?",
      a: "Both! Our fully self-contained mobile vans carry deionized spotless water tanks, quiet onboard power, and commercial steam machines to service your driveway or office parking bay. For paint correction, ceramic coating, tint, and PPF, we require our dust-filtered, climate-controlled studio."
    },
    {
      q: "What is the real difference between wax, sealant, and ceramic coating?",
      a: "Traditional carnauba wax sits on top of paint and lasts 4–8 weeks. Synthetic polymer sealants last 4–6 months. A professional 9H ceramic coating chemically bonds with your clear coat for 3 to 9 years of extreme gloss, UV defense, chemical resistance, and effortless cleaning."
    },
    {
      q: "Is machine paint correction safe for my car's clear coat?",
      a: "Yes—when performed properly. Before touching a single panel with a polisher, we measure your clear-coat thickness using an ultrasonic paint depth gauge so we remove only a microscopic fraction of clear coat (typically 2–4 microns, thinner than a sticky note) to preserve long-term integrity."
    },
    {
      q: "Do I need to pay a deposit to book an appointment?",
      a: "No full prepayment is required online. Standard details require zero deposit—pay only upon pickup after our inspection walkaround. Multi-day ceramic and PPF bays hold your dedicated slot with a refundable confirmation deposit arranged when our concierge confirms."
    },
    {
      q: "What happens if it rains on the day of my ceramic coating?",
      a: "If you're coming to our studio, we cure every coating indoors with short-wave infrared lamps so the surface is rain-safe by pickup. For mobile detailing appointments, we gladly reschedule your slot at zero fee whenever weather impacts quality."
    },
    {
      q: "Can you remove smoke, pet, or spilled milk odors completely?",
      a: "Yes. Simply masking smells with air freshener never works. We extract the physical source from carpets and upholstery, vapor-steam ducts and vents, and run a commercial ozone treatment inside the sealed cabin to neutralize odor molecules permanently."
    },
    {
      q: "What forms of payment do you accept?",
      a: "We accept all major credit/debit cards, Apple Pay, Google Pay, bank transfer, and cash. Gift certificates can also be redeemed directly against any service or membership plan."
    }
  ],

  partners: [
    { name: "XPEL", role: "Certified PPF Installer" },
    { name: "GTECHNIQ", role: "Accredited Studio" },
    { name: "CARPRO", role: "Authorized Finest Detailer" },
    { name: "RUPES", role: "BigFoot Polishing Systems" },
    { name: "KOCH-CHEMIE", role: "German Chemistry Partner" },
    { name: "SCANGRIP", role: "Color-Match Inspection" }
  ]
};
