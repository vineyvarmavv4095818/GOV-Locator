/**
 * Office Deduplication & Schema Validation Utility
 * ────────────────────────────────────────────────
 * Prevents duplicates when merging datasets or importing new offices.
 * Handles fuzzy matching on name + city, phone number matches, and ID conflicts.
 */

function normalize(str) {
  if (!str) return "";
  return String(str)
    .toLowerCase()
    .replace(/[^\w\s]/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Check if two office records represent the same office
 */
function isSameOffice(a, b) {
  // If both have different explicit IDs, they are not the same
  if (a.id && b.id) {
    return a.id === b.id;
  }

  const nameA = normalize(a.name);
  const nameB = normalize(b.name);
  const cityA = normalize(a.city || a.district);
  const cityB = normalize(b.city || b.district);

  // Exact name and city match
  if (nameA === nameB && cityA === cityB) return true;

  // Differentiate zone indicators (e.g., Zone 1 vs Zone 2, I vs II, Greater vs Heritage)
  const zoneWords = ["i", "ii", "1", "2", "greater", "heritage", "city", "rural", "east", "west", "north", "south"];
  const hasDiffZone = zoneWords.some((z) => {
    const aHas = nameA.split(" ").includes(z);
    const bHas = nameB.split(" ").includes(z);
    return aHas !== bHas;
  });
  if (hasDiffZone) return false;

  // Substring match in the same city and category
  if (cityA === cityB && nameA.length > 8 && nameB.length > 8) {
    if (a.category === b.category && (nameA.includes(nameB) || nameB.includes(nameA))) {
      return true;
    }
  }

  // Exact official phone match in the same city (ignoring toll-free 1800 numbers)
  if (
    a.phone &&
    b.phone &&
    cityA === cityB &&
    !a.phone.startsWith("1800") &&
    !b.phone.startsWith("1800")
  ) {
    const cleanPhoneA = a.phone.replace(/[^0-9]/g, "");
    const cleanPhoneB = b.phone.replace(/[^0-9]/g, "");
    if (cleanPhoneA.length >= 8 && cleanPhoneA === cleanPhoneB) {
      return true;
    }
  }

  return false;
}

/**
 * Merge two duplicate records, retaining the richer record's data
 */
function mergeRecords(existing, incoming) {
  const merged = { ...existing, ...incoming };

  // Retain officers from whichever has more
  const officersA = Array.isArray(existing.officers) ? existing.officers : [];
  const officersB = Array.isArray(incoming.officers) ? incoming.officers : [];

  // Deduplicate officers by name
  const officerMap = new Map();
  [...officersA, ...officersB].forEach((off) => {
    if (off && off.name) {
      const key = normalize(off.name);
      if (!officerMap.has(key) || off.phone || off.email) {
        officerMap.set(key, off);
      }
    }
  });
  merged.officers = Array.from(officerMap.values());

  // Merge services
  const servicesA = Array.isArray(existing.services) ? existing.services : [];
  const servicesB = Array.isArray(incoming.services) ? incoming.services : [];
  merged.services = [...new Set([...servicesA, ...servicesB])];

  // Prefer verified status and existing ID if incoming didn't have one
  merged.id = existing.id || incoming.id;
  merged.verification_status =
    incoming.verification_status || existing.verification_status || "unverified";
  merged.last_verified =
    incoming.last_verified || existing.last_verified || new Date().toISOString().slice(0, 7);
  merged.source_url = incoming.source_url || existing.source_url || "";

  return merged;
}

/**
 * Deduplicate an array of offices
 */
function deduplicateOffices(officesList) {
  const result = [];
  const idMap = new Map();

  for (const office of officesList) {
    const existingIndex = result.findIndex((item) => isSameOffice(item, office));

    if (existingIndex !== -1) {
      // Merge with existing record
      result[existingIndex] = mergeRecords(result[existingIndex], office);
    } else {
      // Ensure unique ID
      let id = office.id;
      if (!id || idMap.has(id)) {
        id = Math.max(...Array.from(idMap.keys()), 0) + 1;
        office.id = id;
      }
      idMap.set(id, true);

      // Normalize fields
      office.officers = Array.isArray(office.officers) ? office.officers : [];
      office.services = Array.isArray(office.services) ? office.services : [];
      office.verification_status = office.verification_status || "verified";
      office.last_verified = office.last_verified || "2025-10";

      result.push(office);
    }
  }

  return result;
}

module.exports = {
  isSameOffice,
  mergeRecords,
  deduplicateOffices,
  normalize,
};
