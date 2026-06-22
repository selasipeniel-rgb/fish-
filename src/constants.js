/* ─── CONSTANTS ─────────────────────────────────────────────── */
export const SPECIES_DATA = {
  catfish: { name:"Catfish", feedRates:{fingerling:6,juvenile:4,growout:2.5,preharvest:1.5}, idealFCR:1.5, harvestWeightG:900, pricePerKg:12 },
  tilapia: { name:"Tilapia", feedRates:{fingerling:7,juvenile:4.5,growout:3,preharvest:1.5}, idealFCR:1.6, harvestWeightG:600, pricePerKg:10 },
  salmon:  { name:"Salmon",  feedRates:{fingerling:5,juvenile:3.5,growout:2,preharvest:1},   idealFCR:1.2, harvestWeightG:4000,pricePerKg:45 },
  carp:    { name:"Carp",    feedRates:{fingerling:6,juvenile:4,growout:2.5,preharvest:1.5}, idealFCR:1.7, harvestWeightG:800, pricePerKg:8 },
};

export const STAGES = ["fingerling","juvenile","growout","preharvest"];

export const STAGE_LABELS = {fingerling:"Fingerling",juvenile:"Juvenile",growout:"Grow-out",preharvest:"Pre-harvest"};

export const STAGE_TASKS = {
  fingerling:["Check water temperature (26–30°C)","Feed 3× daily (starter pellets 0.5–1mm)","Monitor dissolved oxygen >5 mg/L","Check for disease signs daily","Maintain stocking density <200/m³","Remove dead fish immediately"],
  juvenile:  ["Feed 3× daily (grower pellets 2mm)","Weekly weight sampling (10 fish/pond)","Monitor pH (6.5–8.5)","Check ammonia levels weekly","Water exchange 20–30% weekly","Record growth data"],
  growout:   ["Feed 2–3× daily (finisher pellets 4–6mm)","Bi-weekly weight sampling","Monitor water quality parameters","Check for overcrowding signs","Adjust feed based on appetite & FCR","Inspect nets/pond walls"],
  preharvest:["Reduce feeding rate gradually","Stop feeding 24–48 h before harvest","Prepare harvest equipment & ice","Grade fish by size","Plan transport & market logistics","Record final biomass estimate"],
};

export const WATER_PARAMS = [
  {key:"temperature",label:"Temperature (°C)",min:22,max:30,unit:"°C"},
  {key:"ph",label:"pH",min:6.5,max:8.5,unit:""},
  {key:"oxygen",label:"Dissolved O₂ (mg/L)",min:5,max:9,unit:"mg/L"},
  {key:"ammonia",label:"Ammonia (mg/L)",min:0,max:0.5,unit:"mg/L"},
  {key:"turbidity",label:"Turbidity (NTU)",min:0,max:40,unit:"NTU"},
];

export const ACTIVITY_TYPES = ["Feeding","Water Change","Sampling","Medication","Stocking","Harvest","Maintenance","Observation","Grading","Fertilization"];

export const EXPENSE_CATS = ["Feed","Labour","Medication","Equipment","Utilities","Transport","Other"];
