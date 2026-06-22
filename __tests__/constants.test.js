import {
  SPECIES_DATA,
  STAGES,
  STAGE_LABELS,
  STAGE_TASKS,
  WATER_PARAMS,
  ACTIVITY_TYPES,
  EXPENSE_CATS,
} from "../src/constants";

/* ═══════════════════════════════════════════════════════════════
   SPECIES_DATA
═══════════════════════════════════════════════════════════════ */
describe("SPECIES_DATA", () => {
  const expectedSpecies = ["catfish", "tilapia", "salmon", "carp"];

  it("contains all expected species", () => {
    expect(Object.keys(SPECIES_DATA)).toEqual(expectedSpecies);
  });

  it.each(expectedSpecies)("%s has required fields", (species) => {
    const sp = SPECIES_DATA[species];
    expect(sp).toHaveProperty("name");
    expect(sp).toHaveProperty("feedRates");
    expect(sp).toHaveProperty("idealFCR");
    expect(sp).toHaveProperty("harvestWeightG");
    expect(sp).toHaveProperty("pricePerKg");
  });

  it.each(expectedSpecies)("%s has feed rates for all stages", (species) => {
    const rates = SPECIES_DATA[species].feedRates;
    STAGES.forEach((stage) => {
      expect(rates).toHaveProperty(stage);
      expect(typeof rates[stage]).toBe("number");
      expect(rates[stage]).toBeGreaterThan(0);
    });
  });

  it.each(expectedSpecies)("%s has positive numeric values", (species) => {
    const sp = SPECIES_DATA[species];
    expect(sp.idealFCR).toBeGreaterThan(0);
    expect(sp.harvestWeightG).toBeGreaterThan(0);
    expect(sp.pricePerKg).toBeGreaterThan(0);
  });

  it.each(expectedSpecies)("%s has a non-empty name string", (species) => {
    expect(typeof SPECIES_DATA[species].name).toBe("string");
    expect(SPECIES_DATA[species].name.length).toBeGreaterThan(0);
  });

  it("catfish has correct specific values", () => {
    const catfish = SPECIES_DATA.catfish;
    expect(catfish.name).toBe("Catfish");
    expect(catfish.idealFCR).toBe(1.5);
    expect(catfish.harvestWeightG).toBe(900);
    expect(catfish.pricePerKg).toBe(12);
    expect(catfish.feedRates).toEqual({
      fingerling: 6,
      juvenile: 4,
      growout: 2.5,
      preharvest: 1.5,
    });
  });

  it("salmon has the highest price per kg", () => {
    const prices = Object.values(SPECIES_DATA).map((sp) => sp.pricePerKg);
    expect(SPECIES_DATA.salmon.pricePerKg).toBe(Math.max(...prices));
  });

  it("salmon has the highest harvest weight", () => {
    const weights = Object.values(SPECIES_DATA).map((sp) => sp.harvestWeightG);
    expect(SPECIES_DATA.salmon.harvestWeightG).toBe(Math.max(...weights));
  });

  it("salmon has the lowest ideal FCR (most efficient)", () => {
    const fcrs = Object.values(SPECIES_DATA).map((sp) => sp.idealFCR);
    expect(SPECIES_DATA.salmon.idealFCR).toBe(Math.min(...fcrs));
  });
});

/* ═══════════════════════════════════════════════════════════════
   STAGES
═══════════════════════════════════════════════════════════════ */
describe("STAGES", () => {
  it("contains exactly 4 stages in lifecycle order", () => {
    expect(STAGES).toEqual(["fingerling", "juvenile", "growout", "preharvest"]);
  });

  it("has no duplicate entries", () => {
    expect(new Set(STAGES).size).toBe(STAGES.length);
  });
});

/* ═══════════════════════════════════════════════════════════════
   STAGE_LABELS
═══════════════════════════════════════════════════════════════ */
describe("STAGE_LABELS", () => {
  it("has a label for every stage", () => {
    STAGES.forEach((stage) => {
      expect(STAGE_LABELS).toHaveProperty(stage);
      expect(typeof STAGE_LABELS[stage]).toBe("string");
    });
  });

  it("has correct human-readable labels", () => {
    expect(STAGE_LABELS).toEqual({
      fingerling: "Fingerling",
      juvenile: "Juvenile",
      growout: "Grow-out",
      preharvest: "Pre-harvest",
    });
  });
});

/* ═══════════════════════════════════════════════════════════════
   STAGE_TASKS
═══════════════════════════════════════════════════════════════ */
describe("STAGE_TASKS", () => {
  it("has tasks for every stage", () => {
    STAGES.forEach((stage) => {
      expect(STAGE_TASKS).toHaveProperty(stage);
      expect(Array.isArray(STAGE_TASKS[stage])).toBe(true);
    });
  });

  it("each stage has at least 3 tasks", () => {
    STAGES.forEach((stage) => {
      expect(STAGE_TASKS[stage].length).toBeGreaterThanOrEqual(3);
    });
  });

  it("all tasks are non-empty strings", () => {
    STAGES.forEach((stage) => {
      STAGE_TASKS[stage].forEach((task) => {
        expect(typeof task).toBe("string");
        expect(task.length).toBeGreaterThan(0);
      });
    });
  });

  it("fingerling tasks mention temperature and feeding", () => {
    const tasks = STAGE_TASKS.fingerling.join(" ");
    expect(tasks).toContain("temperature");
    expect(tasks).toContain("Feed");
  });

  it("preharvest tasks mention harvest preparation", () => {
    const tasks = STAGE_TASKS.preharvest.join(" ");
    expect(tasks).toContain("harvest");
  });
});

/* ═══════════════════════════════════════════════════════════════
   WATER_PARAMS
═══════════════════════════════════════════════════════════════ */
describe("WATER_PARAMS", () => {
  it("contains 5 water parameters", () => {
    expect(WATER_PARAMS).toHaveLength(5);
  });

  it.each(WATER_PARAMS.map((wp) => [wp.key, wp]))(
    "%s has required fields",
    (key, wp) => {
      expect(wp).toHaveProperty("key");
      expect(wp).toHaveProperty("label");
      expect(wp).toHaveProperty("min");
      expect(wp).toHaveProperty("max");
      expect(wp).toHaveProperty("unit");
      expect(typeof wp.key).toBe("string");
      expect(typeof wp.label).toBe("string");
      expect(typeof wp.min).toBe("number");
      expect(typeof wp.max).toBe("number");
    }
  );

  it("all parameters have min < max", () => {
    WATER_PARAMS.forEach((wp) => {
      expect(wp.min).toBeLessThan(wp.max);
    });
  });

  it("includes temperature, ph, oxygen, ammonia, turbidity", () => {
    const keys = WATER_PARAMS.map((wp) => wp.key);
    expect(keys).toEqual([
      "temperature",
      "ph",
      "oxygen",
      "ammonia",
      "turbidity",
    ]);
  });

  it("temperature range is 22-30°C", () => {
    const temp = WATER_PARAMS.find((wp) => wp.key === "temperature");
    expect(temp.min).toBe(22);
    expect(temp.max).toBe(30);
    expect(temp.unit).toBe("°C");
  });

  it("pH range is 6.5-8.5", () => {
    const ph = WATER_PARAMS.find((wp) => wp.key === "ph");
    expect(ph.min).toBe(6.5);
    expect(ph.max).toBe(8.5);
  });

  it("dissolved oxygen range is 5-9 mg/L", () => {
    const o2 = WATER_PARAMS.find((wp) => wp.key === "oxygen");
    expect(o2.min).toBe(5);
    expect(o2.max).toBe(9);
    expect(o2.unit).toBe("mg/L");
  });

  it("ammonia range is 0-0.5 mg/L", () => {
    const nh3 = WATER_PARAMS.find((wp) => wp.key === "ammonia");
    expect(nh3.min).toBe(0);
    expect(nh3.max).toBe(0.5);
  });
});

/* ═══════════════════════════════════════════════════════════════
   ACTIVITY_TYPES
═══════════════════════════════════════════════════════════════ */
describe("ACTIVITY_TYPES", () => {
  it("contains 10 activity types", () => {
    expect(ACTIVITY_TYPES).toHaveLength(10);
  });

  it("has no duplicates", () => {
    expect(new Set(ACTIVITY_TYPES).size).toBe(ACTIVITY_TYPES.length);
  });

  it("includes core activities", () => {
    expect(ACTIVITY_TYPES).toContain("Feeding");
    expect(ACTIVITY_TYPES).toContain("Water Change");
    expect(ACTIVITY_TYPES).toContain("Sampling");
    expect(ACTIVITY_TYPES).toContain("Harvest");
    expect(ACTIVITY_TYPES).toContain("Stocking");
  });

  it("all items are non-empty strings", () => {
    ACTIVITY_TYPES.forEach((t) => {
      expect(typeof t).toBe("string");
      expect(t.length).toBeGreaterThan(0);
    });
  });
});

/* ═══════════════════════════════════════════════════════════════
   EXPENSE_CATS
═══════════════════════════════════════════════════════════════ */
describe("EXPENSE_CATS", () => {
  it("contains 7 expense categories", () => {
    expect(EXPENSE_CATS).toHaveLength(7);
  });

  it("has no duplicates", () => {
    expect(new Set(EXPENSE_CATS).size).toBe(EXPENSE_CATS.length);
  });

  it("includes Feed, Labour, and Equipment", () => {
    expect(EXPENSE_CATS).toContain("Feed");
    expect(EXPENSE_CATS).toContain("Labour");
    expect(EXPENSE_CATS).toContain("Equipment");
  });

  it("includes an Other category as a catch-all", () => {
    expect(EXPENSE_CATS).toContain("Other");
  });
});
