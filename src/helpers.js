import { SPECIES_DATA } from "./constants";

/* ─── DATE / ID HELPERS ──────────────────────────────────────── */
export function daysAgo(n) {
  return new Date(Date.now() - n * 86400000).toISOString().split("T")[0];
}

export function todayStr() {
  return new Date().toISOString().split("T")[0];
}

export function uid() {
  return Math.random().toString(36).slice(2, 9);
}

/* ─── STATUS / CALCULATION HELPERS ───────────────────────────── */
export function getStatus(val, min, max) {
  const m = (max - min) * 0.2;
  if (val < min - m || val > max + m) return "red";
  if (val < min || val > max) return "yellow";
  return "green";
}

export function calcDailyFeed(p) {
  if (!p) return 0;
  const sp = SPECIES_DATA[p.species] || SPECIES_DATA.catfish;
  const rate = sp.feedRates[p.stage] || 3;
  return ((p.avgWeight * p.population) / 1000) * (rate / 100);
}

export function calcBiomass(p) {
  return (p.avgWeight * p.population) / 1000;
}

export function calcEstRevenue(p) {
  const sp = SPECIES_DATA[p.species] || SPECIES_DATA.catfish;
  return calcBiomass(p) * sp.pricePerKg;
}
