/**
 * GOV Locator — Central Offices Database
 * ───────────────────────────────────────
 * Master dataset of all government offices across India.
 * Integrates:
 *   - National offices dataset (across various Indian states/cities)
 *   - Modular Rajasthan district datasets (Ajmer, Jaipur, and future districts)
 *
 * Automatic deduplication and schema validation ensures no duplicate records exist.
 */

const nationalOffices = require("./national_offices");
const { allRajasthanOffices } = require("./rajasthan");
const { deduplicateOffices } = require("./deduplicator");

// Combine national offices and Rajasthan modular districts with duplicate prevention
const rawCombined = [...nationalOffices, ...allRajasthanOffices];
const offices = deduplicateOffices(rawCombined);

module.exports = offices;
