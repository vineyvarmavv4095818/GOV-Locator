/**
 * Import/Export Utility for Gov Locator
 * ──────────────────────────────────────
 * Generates JSON and CSV import/export files for Rajasthan offices.
 */

const fs = require("fs");
const path = require("path");
const { allRajasthanOffices, getRajasthanStats } = require("./rajasthan");
const { deduplicateOffices } = require("./deduplicator");

const IMPORTS_DIR = path.join(__dirname, "imports");
if (!fs.existsSync(IMPORTS_DIR)) {
  fs.mkdirSync(IMPORTS_DIR, { recursive: true });
}

/**
 * Export Rajasthan offices to JSON
 */
function exportToJSON(outputPath) {
  const target = outputPath || path.join(IMPORTS_DIR, "rajasthan_ajmer_jaipur.json");
  const data = {
    metadata: {
      title: "Rajasthan Government Offices & Officers Dataset (Ajmer & Jaipur)",
      exportDate: new Date().toISOString(),
      stats: getRajasthanStats(),
      version: "2.0.0",
    },
    offices: allRajasthanOffices,
  };

  fs.writeFileSync(target, JSON.stringify(data, null, 2), "utf8");
  return target;
}

/**
 * Export Rajasthan offices to CSV
 */
function exportToCSV(outputPath) {
  const target = outputPath || path.join(IMPORTS_DIR, "rajasthan_ajmer_jaipur.csv");

  const headers = [
    "ID",
    "Office Name",
    "Department",
    "Category",
    "District",
    "City",
    "State",
    "Pincode",
    "Office Phone",
    "Office Email",
    "Official Website",
    "Address",
    "Landmark",
    "Latitude",
    "Longitude",
    "Working Hours",
    "Officers Count",
    "Primary Officer Name",
    "Primary Officer Designation",
    "Primary Officer Service",
    "Primary Officer Phone",
    "Primary Officer Email",
    "Verification Status",
    "Last Verified",
    "Source URL",
  ];

  const escapeCSV = (val) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = allRajasthanOffices.map((o) => {
    const primaryOfficer = Array.isArray(o.officers) && o.officers[0] ? o.officers[0] : {};
    return [
      o.id,
      escapeCSV(o.name),
      escapeCSV(o.department || ""),
      escapeCSV(o.category || ""),
      escapeCSV(o.district || o.city || ""),
      escapeCSV(o.city || ""),
      escapeCSV(o.state || "Rajasthan"),
      escapeCSV(o.pincode || ""),
      escapeCSV(o.phone || ""),
      escapeCSV(o.email || ""),
      escapeCSV(o.website || ""),
      escapeCSV(o.address || ""),
      escapeCSV(o.landmark || ""),
      o.coordinates?.lat || "",
      o.coordinates?.lng || "",
      escapeCSV(o.working_hours || ""),
      (o.officers || []).length,
      escapeCSV(primaryOfficer.name || ""),
      escapeCSV(primaryOfficer.designation || ""),
      escapeCSV(primaryOfficer.service || ""),
      escapeCSV(primaryOfficer.phone || ""),
      escapeCSV(primaryOfficer.email || ""),
      escapeCSV(o.verification_status || "verified"),
      escapeCSV(o.last_verified || ""),
      escapeCSV(o.source_url || ""),
    ].join(",");
  });

  const csvContent = [headers.join(","), ...rows].join("\n");
  fs.writeFileSync(target, csvContent, "utf8");
  return target;
}

// If executed directly, run the exports
if (require.main === module) {
  const jsonPath = exportToJSON();
  const csvPath = exportToCSV();
  console.log(`Exported JSON to: ${jsonPath}`);
  console.log(`Exported CSV to: ${csvPath}`);
}

module.exports = {
  exportToJSON,
  exportToCSV,
};

