export const crops = [
  { id: 1, name: 'Paddy', scientific: 'Oryza sativa', variety: 'Jaya, IR-64, MTU-1001', region: 'Karnataka (Mandya, Shivamogga, Davangere, Raichur)', cycle: '120–150 days', water: 'High', yield: '2.5–4.5 tons/ha', msp: 2183, soil_type: 'Clay loam, alluvial', temperature_range: '20–35°C', image_url: '', calendar: [
    { phase: 'Land Preparation', days: 'May–June' }, { phase: 'Sowing', days: 'June–July' }, { phase: 'Transplanting', days: 'July' }, { phase: 'Vegetative Growth', days: 'July–Sept' }, { phase: 'Flowering', days: 'Sept–Oct' }, { phase: 'Harvesting', days: 'Nov–Dec' }
  ], diseases: [
    { name: 'Blast', risk: 'High', symptoms: 'Diamond-shaped lesions on leaves', treatment: 'Carbendazim 50% WP @ 0.1%' },
    { name: 'Bacterial Leaf Blight', risk: 'High', symptoms: 'Yellow to white streaks on leaves', treatment: 'Streptocycline 100g in 200L water' },
    { name: 'Sheath Rot', risk: 'Medium', symptoms: 'Rotting sheath with unpleasant odor', treatment: 'Hexaconazole 5% SC @ 2ml/L' },
    { name: 'Brown Spot', risk: 'Medium', symptoms: 'Dark brown circular spots on leaves', treatment: 'Mancozeb 75% WP @ 2.5g/L' },
  ]},
  { id: 2, name: 'Ragi', scientific: 'Eleusine coracana', variety: 'GPU-28, GPU-45, MR-1', region: 'Karnataka (Tumkur, Chitradurga, Hassan, Kolar)', cycle: '90–120 days', water: 'Low', yield: '1.5–2.5 tons/ha', msp: 3846, soil_type: 'Red loamy, sandy', temperature_range: '18–30°C', image_url: '', calendar: [
    { phase: 'Land Prep', days: 'June–July' }, { phase: 'Sowing', days: 'July–Aug' }, { phase: 'Vegetative', days: 'Aug–Sept' }, { phase: 'Earhead Emergence', days: 'Sept–Oct' }, { phase: 'Harvesting', days: 'Oct–Nov' }
  ], diseases: [
    { name: 'Blast', risk: 'Medium', symptoms: 'Lesions on leaves and neck', treatment: 'Propiconazole 25% EC @ 1ml/L' },
    { name: 'Leaf Spot', risk: 'Medium', symptoms: 'Brown spots with yellow halo', treatment: 'Copper oxychloride 50% WP @ 3g/L' },
  ]},
  { id: 3, name: 'Maize', scientific: 'Zea mays', variety: 'NAH-1137, Ganga-11, Deccan-103', region: 'Karnataka (Belagavi, Dharwad, Haveri, Ballari)', cycle: '90–130 days', water: 'Medium', yield: '3.0–5.0 tons/ha', msp: 2090, soil_type: 'Well-drained loamy', temperature_range: '18–30°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'May–June' }, { phase: 'Vegetative', days: 'June–Aug' }, { phase: 'Tasseling', days: 'Aug' }, { phase: 'Silking', days: 'Aug–Sept' }, { phase: 'Harvesting', days: 'Sept–Oct' }
  ], diseases: [
    { name: 'Turcicum Leaf Blight', risk: 'High', symptoms: 'Cigar-shaped lesions on leaves', treatment: 'Mancozeb 75% WP @ 2.5g/L' },
    { name: 'Stem Rot', risk: 'Medium', symptoms: 'Rotting of stem near base', treatment: 'Carbendazim 50% WP @ 1g/L' },
  ]},
  { id: 4, name: 'Sugarcane', scientific: 'Saccharum officinarum', variety: 'Co-86032, CoC-671, MS-10001', region: 'Karnataka (Belagavi, Mandya, Bagalkot, Vijayapura)', cycle: '10–12 months', water: 'High', yield: '70–90 tons/ha', msp: 3400, soil_type: 'Deep loamy, alluvial', temperature_range: '20–35°C', image_url: '', calendar: [
    { phase: 'Planting', days: 'Nov–Feb' }, { phase: 'Tillering', days: 'Feb–Apr' }, { phase: 'Grand Growth', days: 'Apr–Aug' }, { phase: 'Ripening', days: 'Sept–Oct' }, { phase: 'Harvesting', days: 'Oct–Feb' }
  ], diseases: [
    { name: 'Red Rot', risk: 'High', symptoms: 'Internal stalk reddening', treatment: 'Setching + Carbendazim' },
    { name: 'Smut', risk: 'Medium', symptoms: 'Whip-like black inflorescence', treatment: 'Hot water treatment of setts' },
  ]},
  { id: 5, name: 'Groundnut', scientific: 'Arachis hypogaea', variety: 'JL-24, GPBD-4, TMV-2', region: 'Karnataka (Chitradurga, Tumkur, Ballari, Kolar)', cycle: '90–120 days', water: 'Medium', yield: '1.0–1.8 tons/ha', msp: 5550, soil_type: 'Sandy loam', temperature_range: '22–30°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'June–July' }, { phase: 'Vegetative', days: 'July–Aug' }, { phase: 'Flowering', days: 'Aug–Sept' }, { phase: 'Pegging', days: 'Sept' }, { phase: 'Harvesting', days: 'Oct–Nov' }
  ], diseases: [
    { name: 'Leaf Spot', risk: 'High', symptoms: 'Dark circular spots on leaves', treatment: 'Tebuconazole 50% WG @ 1g/L' },
    { name: 'Stem Rot', risk: 'Medium', symptoms: 'Wilting and stem discoloration', treatment: 'Carbendazim 50% WP @ 2g/kg seed' },
  ]},
  { id: 6, name: 'Cotton', scientific: 'Gossypium hirsutum', variety: 'DCH-32, Bunny, MCU-5', region: 'Karnataka (Dharwad, Belagavi, Haveri, Gadag)', cycle: '140–180 days', water: 'Medium', yield: '2.0–3.5 tons/ha', msp: 6620, soil_type: 'Black, alluvial', temperature_range: '20–35°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'May–June' }, { phase: 'Vegetative', days: 'June–Aug' }, { phase: 'Flowering', days: 'Aug–Sept' }, { phase: 'Boll Formation', days: 'Sept–Oct' }, { phase: 'Harvesting', days: 'Oct–Dec' }
  ], diseases: [
    { name: 'Leaf Curl Virus', risk: 'High', symptoms: 'Leaf curling and stunting', treatment: 'Remove infected plants + insecticide' },
    { name: 'Boll Rot', risk: 'Medium', symptoms: 'Rotting of cotton bolls', treatment: 'Bordeaux mixture 1%' },
  ]},
  { id: 7, name: 'Jowar', scientific: 'Sorghum bicolor', variety: 'M-35-1, CSH-16, SPV-462', region: 'Karnataka (Vijayapura, Bagalkot, Kalaburagi)', cycle: '90–130 days', water: 'Low', yield: '1.5–2.5 tons/ha', msp: 3370, soil_type: 'Black, red sandy loam', temperature_range: '22–32°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'June–July' }, { phase: 'Vegetative', days: 'July–Aug' }, { phase: 'Flowering', days: 'Aug–Sept' }, { phase: 'Grain Fill', days: 'Sept–Oct' }, { phase: 'Harvesting', days: 'Oct–Nov' }
  ], diseases: [
    { name: 'Grain Mold', risk: 'Medium', symptoms: 'Moldy grains with discoloration', treatment: 'Carbendazim 50% WP @ 1g/L' },
    { name: 'Downy Mildew', risk: 'Medium', symptoms: 'White fungal growth on leaves', treatment: 'Metalaxyl 35% WS @ 2g/kg seed' },
  ]},
  { id: 8, name: 'Tur (Pigeonpea)', scientific: 'Cajanus cajan', variety: 'BRG-1, ICPL-87119, Asha', region: 'Karnataka (Kalaburagi, Vijayapura, Bidar)', cycle: '150–180 days', water: 'Low', yield: '0.8–1.2 tons/ha', msp: 7000, soil_type: 'Red loamy, black', temperature_range: '18–35°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'June–July' }, { phase: 'Vegetative', days: 'July–Oct' }, { phase: 'Flowering', days: 'Oct–Nov' }, { phase: 'Pod Formation', days: 'Nov–Dec' }, { phase: 'Harvesting', days: 'Dec–Jan' }
  ], diseases: [
    { name: 'Wilt', risk: 'High', symptoms: 'Wilting and yellowing of leaves', treatment: 'Seed treatment with Trichoderma' },
    { name: 'Pod Borer', risk: 'High', symptoms: 'Holes in pods and seeds', treatment: 'Indoxacarb 14.5% SC @ 1ml/L' },
  ]},
  { id: 9, name: 'Greengram', scientific: 'Vigna radiata', variety: 'S-9, PDM-11, KM-11', region: 'Karnataka (Chitradurga, Tumkur, Ballari)', cycle: '60–75 days', water: 'Low', yield: '0.6–0.9 tons/ha', msp: 8550, soil_type: 'Sandy loam', temperature_range: '20–35°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'June–July' }, { phase: 'Vegetative', days: 'July–Aug' }, { phase: 'Flowering', days: 'Aug' }, { phase: 'Pod Formation', days: 'Aug–Sept' }, { phase: 'Harvesting', days: 'Sept' }
  ], diseases: [
    { name: 'Powdery Mildew', risk: 'Medium', symptoms: 'White powdery coating on leaves', treatment: 'Sulfur 80% WP @ 2g/L' },
    { name: 'Yellow Mosaic', risk: 'High', symptoms: 'Yellow patches on leaves', treatment: 'Imidacloprid 17.8% SL @ 0.5ml/L' },
  ]},
  { id: 10, name: 'Potato', scientific: 'Solanum tuberosum', variety: 'Kufri Jyoti, Kufri Chandramukhi', region: 'Karnataka (Chikkaballapura, Hassan, Belagavi)', cycle: '70–100 days', water: 'Medium', yield: '15–22 tons/ha', msp: 1550, soil_type: 'Sandy loam, well-drained', temperature_range: '15–25°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'Oct–Nov' }, { phase: 'Vegetative', days: 'Nov–Dec' }, { phase: 'Tuber Initiation', days: 'Dec' }, { phase: 'Tuber Growth', days: 'Dec–Jan' }, { phase: 'Harvesting', days: 'Jan–Feb' }
  ], diseases: [
    { name: 'Late Blight', risk: 'High', symptoms: 'Water-soaked lesions on leaves', treatment: 'Mancozeb 75% WP @ 2.5g/L' },
    { name: 'Early Blight', risk: 'Medium', symptoms: 'Dark concentric ring spots', treatment: 'Chlorothalonil 75% WP @ 2g/L' },
  ]},
  { id: 11, name: 'Tomato', scientific: 'Solanum lycopersicum', variety: 'Arka Vikas, Arka Saurabh, Pusa Ruby', region: 'Karnataka (Kolar, Chikkaballapura, Belagavi)', cycle: '70–90 days', water: 'Medium', yield: '25–35 tons/ha', msp: 0, soil_type: 'Sandy loam, clay loam', temperature_range: '18–28°C', image_url: '', calendar: [
    { phase: 'Sowing', days: 'June–July' }, { phase: 'Transplanting', days: 'July–Aug' }, { phase: 'Vegetative', days: 'Aug–Sept' }, { phase: 'Flowering', days: 'Sept' }, { phase: 'Harvesting', days: 'Oct–Dec' }
  ], diseases: [
    { name: 'Leaf Curl Virus', risk: 'High', symptoms: 'Leaf curling and yellowing', treatment: 'Remove infected plants + Imidacloprid' },
    { name: 'Early Blight', risk: 'Medium', symptoms: 'Dark spots on leaves', treatment: 'Mancozeb 75% WP @ 2.5g/L' },
  ]},
  { id: 12, name: 'Coffee', scientific: 'Coffea arabica', variety: 'S-795, Cauvery, Chandragiri', region: 'Karnataka (Chikkamagaluru, Kodagu, Hassan)', cycle: '3–4 years to first harvest', water: 'Medium', yield: '800–1200 kg/ha', msp: 0, soil_type: 'Rich forest loam', temperature_range: '15–28°C', image_url: '', calendar: [
    { phase: 'Pre-monsoon', days: 'Feb–May' }, { phase: 'Monsoon Growth', days: 'June–Sept' }, { phase: 'Post-monsoon', days: 'Oct–Jan' }, { phase: 'Harvesting', days: 'Nov–Feb' }
  ], diseases: [
    { name: 'Leaf Rust', risk: 'High', symptoms: 'Orange-yellow powdery spots', treatment: 'Hexaconazole 5% EC @ 2ml/L' },
    { name: 'Berry Borer', risk: 'High', symptoms: 'Holes in coffee berries', treatment: 'Trap with ethanol + pheromone' },
  ]},
];

export const cities = [
  'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru', 'Bidar', 'Chikkaballapura', 'Chikkamagaluru',
  'Chitradurga', 'Dakshina Kannada', 'Davangere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri',
  'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru', 'Raichur', 'Ramanagara',
  'Shivamogga', 'Tumkur', 'Udupi', 'Vijayapura',
];

export const schemes = [
  { name: 'PM-KISAN', description: '₹6,000/year income support to farmers', eligibility: 'All landholding farmers' },
  { name: 'PMFBY', description: 'Crop insurance at low premiums', eligibility: 'All farmers availing crop loans' },
  { name: 'PM-KMY', description: '₹6,000/month pension for small farmers (60+)', eligibility: 'Small & marginal farmers, 18-40 years' },
  { name: 'KCC', description: 'Short-term crop loans up to ₹3L at 4% interest', eligibility: 'All farmers' },
  { name: 'Soil Health Card', description: 'Soil nutrient analysis every 2 years', eligibility: 'All landholding farmers' },
  { name: 'Rythu Bandhu', description: '₹10,000/acre/year investment support', eligibility: 'All landholding farmers (Telangana)' },
  { name: 'Rythu Bharosa', description: '₹13,500/year financial assistance', eligibility: 'Andhra Pradesh farmers' },
  { name: 'e-NAM', description: 'Online trading platform for better price discovery', eligibility: 'All farmers & traders' },
  { name: 'Sub-Mission on Seeds', description: 'Subsidy on certified/quality seeds', eligibility: 'All farmers through DBT' },
  { name: 'Per Drop More Crop', description: 'Subsidy on micro-irrigation (drip/sprinkler)', eligibility: 'Small & marginal farmers - 55% subsidy' },
];

export const soilTypes = ['Alluvial', 'Black', 'Red', 'Laterite', 'Sandy', 'Clay', 'Loamy'];

export const mspData = {
  Paddy: 2183, Ragi: 3846, Maize: 2090, Sugarcane: 3400, Groundnut: 5550,
  Cotton: 6620, Jowar: 3370, Tur: 7000, Greengram: 8550, Potato: 1550,
};
