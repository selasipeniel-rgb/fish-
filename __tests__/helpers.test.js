import {
  daysAgo,
  todayStr,
  uid,
  getStatus,
  calcDailyFeed,
  calcBiomass,
  calcEstRevenue,
} from "../src/helpers";

/* ═══════════════════════════════════════════════════════════════
   daysAgo
═══════════════════════════════════════════════════════════════ */
describe("daysAgo", () => {
  it("returns today's date for n=0", () => {
    const today = new Date().toISOString().split("T")[0];
    expect(daysAgo(0)).toBe(today);
  });

  it("returns yesterday's date for n=1", () => {
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];
    expect(daysAgo(1)).toBe(yesterday);
  });

  it("returns a date 30 days ago for n=30", () => {
    const thirtyAgo = new Date(Date.now() - 30 * 86400000)
      .toISOString()
      .split("T")[0];
    expect(daysAgo(30)).toBe(thirtyAgo);
  });

  it("returns YYYY-MM-DD format", () => {
    expect(daysAgo(5)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

/* ═══════════════════════════════════════════════════════════════
   todayStr
═══════════════════════════════════════════════════════════════ */
describe("todayStr", () => {
  it("returns today's date in YYYY-MM-DD format", () => {
    const today = new Date().toISOString().split("T")[0];
    expect(todayStr()).toBe(today);
  });

  it("matches YYYY-MM-DD pattern", () => {
    expect(todayStr()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

/* ═══════════════════════════════════════════════════════════════
   uid
═══════════════════════════════════════════════════════════════ */
describe("uid", () => {
  it("returns a string", () => {
    expect(typeof uid()).toBe("string");
  });

  it("returns a non-empty string", () => {
    expect(uid().length).toBeGreaterThan(0);
  });

  it("returns a string of at most 7 characters", () => {
    expect(uid().length).toBeLessThanOrEqual(7);
  });

  it("generates unique values across calls", () => {
    const ids = new Set(Array.from({ length: 50 }, () => uid()));
    expect(ids.size).toBeGreaterThan(1);
  });

  it("contains only alphanumeric characters", () => {
    expect(uid()).toMatch(/^[a-z0-9]+$/);
  });
});

/* ═══════════════════════════════════════════════════════════════
   getStatus
═══════════════════════════════════════════════════════════════ */
describe("getStatus", () => {
  // For range [22, 30] (temperature), margin = (30-22)*0.2 = 1.6
  const min = 22;
  const max = 30;
  const margin = (max - min) * 0.2; // 1.6

  it('returns "green" when value is within range', () => {
    expect(getStatus(25, min, max)).toBe("green");
    expect(getStatus(22, min, max)).toBe("green");
    expect(getStatus(30, min, max)).toBe("green");
  });

  it('returns "yellow" when value is slightly below min', () => {
    // val < min but val >= min - margin → yellow
    expect(getStatus(21, min, max)).toBe("yellow");
    expect(getStatus(20.5, min, max)).toBe("yellow");
  });

  it('returns "yellow" when value is slightly above max', () => {
    // val > max but val <= max + margin → yellow
    expect(getStatus(31, min, max)).toBe("yellow");
    expect(getStatus(31.5, min, max)).toBe("yellow");
  });

  it('returns "red" when value is far below min', () => {
    // val < min - margin → red
    expect(getStatus(19, min, max)).toBe("red");
    expect(getStatus(0, min, max)).toBe("red");
  });

  it('returns "red" when value is far above max', () => {
    // val > max + margin → red
    expect(getStatus(32, min, max)).toBe("red");
    expect(getStatus(50, min, max)).toBe("red");
  });

  it("handles edge case: value exactly at boundary", () => {
    // At min boundary
    expect(getStatus(min, min, max)).toBe("green");
    // At max boundary
    expect(getStatus(max, min, max)).toBe("green");
  });

  it("works with pH range [6.5, 8.5]", () => {
    // margin = (8.5-6.5)*0.2 = 0.4
    expect(getStatus(7.0, 6.5, 8.5)).toBe("green");
    expect(getStatus(6.2, 6.5, 8.5)).toBe("yellow"); // below min but within margin
    expect(getStatus(5.0, 6.5, 8.5)).toBe("red"); // far below
    expect(getStatus(8.8, 6.5, 8.5)).toBe("yellow"); // above max but within margin
    expect(getStatus(9.5, 6.5, 8.5)).toBe("red"); // far above
  });

  it("works with ammonia range [0, 0.5]", () => {
    // margin = 0.5*0.2 = 0.1
    expect(getStatus(0.3, 0, 0.5)).toBe("green");
    expect(getStatus(0.55, 0, 0.5)).toBe("yellow");
    expect(getStatus(0.7, 0, 0.5)).toBe("red");
  });

  it('returns "green" at min - margin boundary (not strictly less)', () => {
    // val = min - margin = 22 - 1.6 = 20.4 → val < min but val >= min - m → yellow
    expect(getStatus(20.4, min, max)).toBe("yellow");
  });

  it('returns "red" just below min - margin', () => {
    // val < min - margin = 20.4
    expect(getStatus(20.3, min, max)).toBe("red");
  });
});

/* ═══════════════════════════════════════════════════════════════
   calcBiomass
═══════════════════════════════════════════════════════════════ */
describe("calcBiomass", () => {
  it("calculates biomass in kg from avgWeight(g) and population", () => {
    // (350 * 500) / 1000 = 175 kg
    expect(calcBiomass({ avgWeight: 350, population: 500 })).toBe(175);
  });

  it("returns 0 for zero population", () => {
    expect(calcBiomass({ avgWeight: 350, population: 0 })).toBe(0);
  });

  it("returns 0 for zero weight", () => {
    expect(calcBiomass({ avgWeight: 0, population: 500 })).toBe(0);
  });

  it("handles large populations", () => {
    // (10 * 100000) / 1000 = 1000 kg
    expect(calcBiomass({ avgWeight: 10, population: 100000 })).toBe(1000);
  });

  it("handles decimal weights", () => {
    // (12.5 * 200) / 1000 = 2.5 kg
    expect(calcBiomass({ avgWeight: 12.5, population: 200 })).toBe(2.5);
  });
});

/* ═══════════════════════════════════════════════════════════════
   calcDailyFeed
═══════════════════════════════════════════════════════════════ */
describe("calcDailyFeed", () => {
  it("returns 0 for null/undefined pond", () => {
    expect(calcDailyFeed(null)).toBe(0);
    expect(calcDailyFeed(undefined)).toBe(0);
  });

  it("calculates daily feed for catfish growout", () => {
    const pond = { species: "catfish", stage: "growout", avgWeight: 350, population: 500 };
    // biomass = (350*500)/1000 = 175 kg
    // catfish growout rate = 2.5%
    // daily feed = 175 * 2.5/100 = 4.375 kg
    expect(calcDailyFeed(pond)).toBeCloseTo(4.375, 3);
  });

  it("calculates daily feed for tilapia juvenile", () => {
    const pond = { species: "tilapia", stage: "juvenile", avgWeight: 80, population: 800 };
    // biomass = (80*800)/1000 = 64 kg
    // tilapia juvenile rate = 4.5%
    // daily = 64 * 4.5/100 = 2.88 kg
    expect(calcDailyFeed(pond)).toBeCloseTo(2.88, 3);
  });

  it("calculates daily feed for salmon fingerling", () => {
    const pond = { species: "salmon", stage: "fingerling", avgWeight: 10, population: 1000 };
    // biomass = (10*1000)/1000 = 10 kg
    // salmon fingerling rate = 5%
    // daily = 10 * 5/100 = 0.5 kg
    expect(calcDailyFeed(pond)).toBeCloseTo(0.5, 3);
  });

  it("calculates daily feed for carp preharvest", () => {
    const pond = { species: "carp", stage: "preharvest", avgWeight: 700, population: 300 };
    // biomass = (700*300)/1000 = 210 kg
    // carp preharvest rate = 1.5%
    // daily = 210 * 1.5/100 = 3.15 kg
    expect(calcDailyFeed(pond)).toBeCloseTo(3.15, 3);
  });

  it("falls back to catfish data for unknown species", () => {
    const pond = { species: "unknown", stage: "growout", avgWeight: 100, population: 100 };
    // falls back to catfish: growout rate = 2.5%
    // biomass = 10 kg, daily = 10*2.5/100 = 0.25
    expect(calcDailyFeed(pond)).toBeCloseTo(0.25, 3);
  });

  it("falls back to rate 3 for unknown stage", () => {
    const pond = { species: "catfish", stage: "unknown_stage", avgWeight: 100, population: 100 };
    // biomass = 10 kg, fallback rate = 3%
    // daily = 10 * 3/100 = 0.3
    expect(calcDailyFeed(pond)).toBeCloseTo(0.3, 3);
  });
});

/* ═══════════════════════════════════════════════════════════════
   calcEstRevenue
═══════════════════════════════════════════════════════════════ */
describe("calcEstRevenue", () => {
  it("calculates revenue for catfish pond", () => {
    const pond = { species: "catfish", avgWeight: 350, population: 500 };
    // biomass = 175 kg, catfish price = 12 GHS/kg
    // revenue = 175 * 12 = 2100
    expect(calcEstRevenue(pond)).toBe(2100);
  });

  it("calculates revenue for tilapia pond", () => {
    const pond = { species: "tilapia", avgWeight: 80, population: 800 };
    // biomass = 64 kg, tilapia price = 10 GHS/kg
    // revenue = 64 * 10 = 640
    expect(calcEstRevenue(pond)).toBe(640);
  });

  it("calculates revenue for salmon pond", () => {
    const pond = { species: "salmon", avgWeight: 4000, population: 100 };
    // biomass = 400 kg, salmon price = 45 GHS/kg
    // revenue = 400 * 45 = 18000
    expect(calcEstRevenue(pond)).toBe(18000);
  });

  it("calculates revenue for carp pond", () => {
    const pond = { species: "carp", avgWeight: 800, population: 200 };
    // biomass = 160 kg, carp price = 8 GHS/kg
    // revenue = 160 * 8 = 1280
    expect(calcEstRevenue(pond)).toBe(1280);
  });

  it("falls back to catfish price for unknown species", () => {
    const pond = { species: "unknown", avgWeight: 100, population: 100 };
    // biomass = 10 kg, catfish price = 12
    // revenue = 10 * 12 = 120
    expect(calcEstRevenue(pond)).toBe(120);
  });

  it("returns 0 revenue for zero population", () => {
    const pond = { species: "catfish", avgWeight: 350, population: 0 };
    expect(calcEstRevenue(pond)).toBe(0);
  });
});
