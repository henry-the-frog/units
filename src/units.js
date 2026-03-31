// units.js — Unit conversion library

const CONVERSIONS = {
  length: {
    m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254,
    nm: 1852, // nautical mile
  },
  weight: {
    kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495, ton: 1000, st: 6.35029,
  },
  time: {
    s: 1, ms: 0.001, min: 60, h: 3600, day: 86400, week: 604800, month: 2592000, year: 31536000,
  },
  speed: {
    'km/h': 1, 'mph': 1.60934, 'm/s': 3.6, 'kn': 1.852, 'ft/s': 1.09728,
  },
  data: {
    B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776,
    bit: 0.125, Kb: 128, Mb: 131072, Gb: 134217728,
  },
  area: {
    'm2': 1, 'km2': 1e6, 'cm2': 1e-4, 'ha': 10000, 'acre': 4046.86, 'ft2': 0.092903, 'mi2': 2.59e6,
  },
  volume: {
    L: 1, mL: 0.001, gal: 3.78541, qt: 0.946353, pt: 0.473176, cup: 0.236588, 'fl oz': 0.0295735, 'm3': 1000,
  },
};

// Temperature is special (not linear)
function tempConvert(value, from, to) {
  // Convert to Celsius first
  let celsius;
  switch (from) {
    case 'C': celsius = value; break;
    case 'F': celsius = (value - 32) * 5 / 9; break;
    case 'K': celsius = value - 273.15; break;
    default: throw new Error(`Unknown temp unit: ${from}`);
  }
  // Convert from Celsius to target
  switch (to) {
    case 'C': return celsius;
    case 'F': return celsius * 9 / 5 + 32;
    case 'K': return celsius + 273.15;
    default: throw new Error(`Unknown temp unit: ${to}`);
  }
}

export function convert(value, from, to) {
  // Temperature
  if (['C', 'F', 'K'].includes(from) && ['C', 'F', 'K'].includes(to)) {
    return tempConvert(value, from, to);
  }

  // Find category
  for (const [, units] of Object.entries(CONVERSIONS)) {
    if (from in units && to in units) {
      return value * units[from] / units[to];
    }
  }
  throw new Error(`Cannot convert ${from} to ${to}`);
}

export function listUnits(category) {
  if (category === 'temperature') return ['C', 'F', 'K'];
  return Object.keys(CONVERSIONS[category] || {});
}

export function categories() {
  return [...Object.keys(CONVERSIONS), 'temperature'];
}

// Fluent API
export function unit(value, from) {
  return {
    to: (to) => convert(value, from, to),
    value,
    unit: from,
  };
}
