#!/usr/bin/env node
/**
 * DOOH/OOH Impact Calculator
 *
 * Estimates electricity use and lists documented evidence for a DOOH/OOH project.
 * It gives no crash rate, no health figure and no overall rating, because the
 * records do not support them.
 *
 * Usage (CLI):
 *   node scripts/impact-calculator.js --screens 50 --type large --location highway --city amsterdam --concession 15 --investment 5000000
 *
 * Usage (JSON stdin):
 *   echo '{"screens":50,"type":"large","location":"highway","city":"amsterdam","concession_years":15,"investment_eur":5000000}' | node scripts/impact-calculator.js
 *
 * Usage (require):
 *   const { calculate } = require('./scripts/impact-calculator');
 *   const result = calculate({ screens: 50, type: 'large', location: 'highway', city: 'amsterdam', concession_years: 15 });
 */

'use strict';

const path = require('path');
const fs   = require('fs');

const CITIES_PATH = path.join(__dirname, '..', 'data', 'cities.json');

// --- Documented base rates (all cite source claim IDs) ---
const RATES = {
  energy: {
    large_kwh_per_year:  41627,  // res-001: "large format billboard", calculated by Adfree Cities
    medium_kwh_per_year: 11501,  // res-001: "six-sheet 1.2m×1.8m"
    household_per_large: 11,     // res-001
    household_per_medium: 3,     // res-001
  },
};

function loadCities() {
  try {
    return JSON.parse(fs.readFileSync(CITIES_PATH, 'utf8'));
  } catch {
    return null;
  }
}

function lookupCity(cityName) {
  const db = loadCities();
  if (!db) return null;
  const all = [...(db.cities || []), ...(db.national || [])];
  return all.find(c =>
    c.name.toLowerCase().includes(cityName.toLowerCase()) ||
    cityName.toLowerCase().includes(c.name.toLowerCase().split(' ')[0])
  ) || null;
}

function calculate(opts) {
  const {
    screens         = 1,
    type            = 'large',          // 'large' | 'medium'
    location        = 'urban',          // 'highway' | 'urban'
    city            = null,
    concession_years = 10,
    investment_eur  = null,
    food_ad_pct     = 0,                // 0–100: % of inventory showing food ads
    restricted_pct  = null,             // 0–100: revenue share in restricted categories, supplied by the user
  } = opts;

  const isLarge = type !== 'medium';
  const kwh_per_screen = isLarge ? RATES.energy.large_kwh_per_year : RATES.energy.medium_kwh_per_year;
  const hh_per_screen  = isLarge ? RATES.energy.household_per_large : RATES.energy.household_per_medium;

  // 1. ENERGY
  const energy = {
    kwh_per_year:          screens * kwh_per_screen,
    household_equivalent:  screens * hh_per_screen,
    basis:                 `${screens} ${type} screens × ${kwh_per_screen} kWh/screen/year`,
    source:                'res-001',
  };

  // 2. REVENUE SCENARIO — only with a share supplied by the user
  const revenue_scenario = {
    note: 'No audited share of revenue at risk is known (eco-009). Enter the operator\'s own share with --restricted-pct.',
    source: 'eco-009',
  };
  if (investment_eur && restricted_pct !== null) {
    revenue_scenario.assumed_restricted_pct = restricted_pct;
    revenue_scenario.exposed_amount_eur = Math.round(investment_eur * restricted_pct / 100);
  }

  // 3. CONTRACT TERM
  const contract_term = {
    concession_years,
    note: 'New rules during a long contract can devalue digital investments. Check the contract terms.',
    source: 'eco-010, reg-035',
  };

  // 4. TRAFFIC SAFETY
  const traffic_safety = {
    note: 'Digital billboards draw longer glances. Evidence for more crashes is mixed: correlation in safety-007, no significant effect in safety-013.',
    source: 'safety-007, safety-008, safety-013, safety-015',
    site_check: location === 'highway' ? 'Site-specific review recommended for high-speed roads.' : 'Check junctions, crossings and traffic signs near the site.',
  };

  // 5. FOOD ADVERTISING
  const health = {};
  if (food_ad_pct > 0) {
    health.food_advertising = {
      food_ad_pct_of_inventory: food_ad_pct,
      note: 'Studies link food advertising with weight or purchases, but results differ. No case numbers can be derived for a single project.',
      source: 'health-003, health-009, health-023',
    };
  }

  // 6. CITY REGULATORY CONTEXT
  let regulatory = { city: city || 'not specified' };
  if (city) {
    const cityData = lookupCity(city);
    if (cityData) {
      regulatory = {
        city: cityData.name,
        country: cityData.country,
        status: cityData.regulatory_status,
        active_bans: cityData.active_bans || [],
        key_claims: cityData.key_claims || [],
      };
      if (cityData.ban_effective) regulatory.ban_effective = cityData.ban_effective;
      if (cityData.pending_legislation) regulatory.pending = cityData.pending_legislation;
      if (cityData.contract_note) regulatory.contract_note = cityData.contract_note;
    } else {
      regulatory.note = `City "${city}" not in documented database. Check data/cities.json for covered cities.`;
    }
  }

  return {
    input: { screens, type, location, city, concession_years, investment_eur, food_ad_pct, restricted_pct },
    energy,
    revenue_scenario,
    contract_term,
    traffic_safety,
    ...(Object.keys(health).length ? { health } : {}),
    regulatory,
    disclaimer: 'Energy values come from a campaign calculation (res-001), not from meters; real units often use less (res-013). See data/index.json for sources. This tool does not constitute financial or legal advice.',
  };
}

// --- CLI entry point ---
if (require.main === module) {
  let opts = {};

  const hasArgs = process.argv.length > 2 && !process.argv.includes('--stdin');

  if (hasArgs) {
    const args = process.argv.slice(2);
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--screens')       opts.screens          = +args[++i];
      if (args[i] === '--type')          opts.type             = args[++i];
      if (args[i] === '--location')      opts.location         = args[++i];
      if (args[i] === '--city')          opts.city             = args[++i];
      if (args[i] === '--concession')    opts.concession_years = +args[++i];
      if (args[i] === '--investment')    opts.investment_eur   = +args[++i];
      if (args[i] === '--restricted-pct') opts.restricted_pct = +args[++i];
      if (args[i] === '--food-ad-pct')   opts.food_ad_pct      = +args[++i];
    }
    console.log(JSON.stringify(calculate(opts), null, 2));
  } else {
    let raw = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => raw += chunk);
    process.stdin.on('end', () => {
      try { opts = JSON.parse(raw); } catch { opts = {}; }
      console.log(JSON.stringify(calculate(opts), null, 2));
    });
  }
}

module.exports = { calculate, lookupCity, RATES };
