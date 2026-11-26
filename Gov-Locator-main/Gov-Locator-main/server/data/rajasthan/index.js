/**
 * Rajasthan Districts Data Index
 * ──────────────────────────────
 * Modular district loader for Rajasthan.
 * Automatically loads all district data files in this directory.
 * To add a new district (e.g., Jodhpur, Kota, Udaipur):
 *   1. Create `<district>.js` in this folder exporting an array of office objects.
 *   2. It will automatically be discovered and merged!
 */

const fs = require("fs");
const path = require("path");

const districts = {};
const allRajasthanOffices = [];

// Read all .js files in the current directory except index.js
const districtFiles = fs.readdirSync(__dirname).filter(
  (file) => file.endsWith(".js") && file !== "index.js"
);

for (const file of districtFiles) {
  const districtSlug = path.basename(file, ".js").toLowerCase();
  try {
    const offices = require(path.join(__dirname, file));
    if (Array.isArray(offices)) {
      districts[districtSlug] = offices;
      allRajasthanOffices.push(...offices);
    }
  } catch (err) {
    console.error(`Failed to load district file ${file}:`, err.message);
  }
}

/**
 * Get all offices for a specific Rajasthan district
 * @param {string} districtName (e.g., "ajmer", "jaipur")
 */
function getDistrictOffices(districtName) {
  if (!districtName) return allRajasthanOffices;
  const slug = districtName.toLowerCase().trim();
  return districts[slug] || [];
}

/**
 * Get summary stats for all Rajasthan districts
 */
function getRajasthanStats() {
  const districtList = Object.keys(districts).map((slug) => {
    const list = districts[slug];
    const officerCount = list.reduce(
      (sum, o) => sum + (Array.isArray(o.officers) ? o.officers.length : 0),
      0
    );
    const districtName = list[0]?.district || slug.charAt(0).toUpperCase() + slug.slice(1);
    return {
      slug,
      name: districtName,
      officeCount: list.length,
      officerCount,
    };
  });

  return {
    totalDistricts: districtList.length,
    totalOffices: allRajasthanOffices.length,
    totalOfficers: allRajasthanOffices.reduce(
      (sum, o) => sum + (Array.isArray(o.officers) ? o.officers.length : 0),
      0
    ),
    districts: districtList,
  };
}

module.exports = {
  districts,
  allRajasthanOffices,
  getDistrictOffices,
  getRajasthanStats,
};

