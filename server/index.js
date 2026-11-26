const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const offices = require("./data/offices");
const { getRajasthanStats, getDistrictOffices } = require("./data/rajasthan");
const { deduplicateOffices } = require("./data/deduplicator");
const { exportToJSON, exportToCSV } = require("./data/importExport");
const auth = require("./auth");

const app = express();
const PORT = process.env.PORT || 5000;

// ── In-memory mutable offices array (supports admin CRUD at runtime) ─────────
let officesData = [...offices];

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Serve static client files ────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "../client")));

// ── Helper: normalise string for case-insensitive search ─────────────────────
function normalize(str) {
  if (!str) return "";
  return str.toLowerCase().trim();
}

// ── Admin auth middleware ────────────────────────────────────────────────────
function requireAdmin(req, res, next) {
  const token = req.headers["x-admin-token"];
  if (token !== "govlocator-admin-2025") {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  next();
}

/**
 * POST /api/auth/signup
 */
app.post("/api/auth/signup", (req, res) => {
  try {
    const result = auth.signup(req.body || {});
    if (!result.ok) {
      return res.status(result.status).json({ success: false, message: result.message });
    }
    res.status(201).json({ success: true, token: result.token, user: result.user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not create account" });
  }
});

/**
 * POST /api/auth/login
 */
app.post("/api/auth/login", (req, res) => {
  try {
    const result = auth.login(req.body || {});
    if (!result.ok) {
      return res.status(result.status).json({ success: false, message: result.message });
    }
    res.json({ success: true, token: result.token, user: result.user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not sign in" });
  }
});

/**
 * GET /api/auth/me
 */
app.get("/api/auth/me", (req, res) => {
  const user = auth.getUserFromToken(auth.extractToken(req));
  if (!user) {
    return res.status(401).json({ success: false, message: "Not signed in" });
  }
  res.json({ success: true, user });
});

/**
 * POST /api/auth/logout
 */
app.post("/api/auth/logout", (req, res) => {
  auth.destroySession(auth.extractToken(req));
  res.json({ success: true });
});

// ── Routes ───────────────────────────────────────────────────────────────────

/**
 * GET /api/offices
 * Returns all offices, with optional filtering.
 * Query params:
 *   - category   (string) : filter by category slug
 *   - city       (string) : filter by city name
 *   - district   (string) : filter by district name (e.g., "Ajmer", "Jaipur")
 *   - department (string) : filter by department name
 *   - status     (string) : filter by verification_status
 *   - q          (string) : search by name / address / type / services / officers / phone
 */
app.get("/api/offices", (req, res) => {
  try {
    let result = [...officesData];
    const { category, city, district, department, q, status } = req.query;

    if (category && category !== "all") {
      result = result.filter((o) => {
        if (normalize(category) === "phed" || normalize(category) === "water") {
          return normalize(o.category) === "phed" || normalize(o.category) === "water";
        }
        return normalize(o.category) === normalize(category);
      });
    }

    if (city) {
      result = result.filter(
        (o) =>
          normalize(o.city).includes(normalize(city)) ||
          normalize(o.district).includes(normalize(city))
      );
    }

    if (district) {
      result = result.filter(
        (o) =>
          normalize(o.district || "").includes(normalize(district)) ||
          normalize(o.city || "").includes(normalize(district))
      );
    }

    if (department) {
      result = result.filter((o) =>
        normalize(o.department || "").includes(normalize(department))
      );
    }

    if (status) {
      result = result.filter(
        (o) => normalize(o.verification_status || "") === normalize(status)
      );
    }

    if (q) {
      const term = normalize(q);
      result = result.filter((o) => {
        // Match office base fields
        const matchBasic =
          normalize(o.name).includes(term) ||
          normalize(o.address).includes(term) ||
          normalize(o.type).includes(term) ||
          normalize(o.city).includes(term) ||
          normalize(o.district || "").includes(term) ||
          normalize(o.department || "").includes(term) ||
          normalize(o.state).includes(term) ||
          normalize(o.phone || "").includes(term) ||
          (o.services && o.services.some((s) => normalize(s).includes(term)));

        if (matchBasic) return true;

        // Match posted officers
        if (Array.isArray(o.officers) && o.officers.length > 0) {
          return o.officers.some(
            (off) =>
              normalize(off.name).includes(term) ||
              normalize(off.designation).includes(term) ||
              normalize(off.service || "").includes(term) ||
              normalize(off.phone || "").includes(term) ||
              normalize(off.email || "").includes(term)
          );
        }

        return false;
      });
    }

    res.json({
      success: true,
      count: result.length,
      data: result,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/offices/:id
 * Returns a single office by ID with full officer list & contact details.
 */
app.get("/api/offices/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const office = officesData.find((o) => o.id === id);

    if (!office) {
      return res.status(404).json({ success: false, message: "Office not found" });
    }

    res.json({ success: true, data: office });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/offices/:id/related
 * Returns the parent office and child offices of the given office.
 * Matches using the `parent_office` field.
 * Response: { parent: {...} | null, children: [...] }
 */
app.get("/api/offices/:id/related", (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const office = officesData.find((o) => o.id === id);

    if (!office) {
      return res.status(404).json({ success: false, message: "Office not found" });
    }

    // Find parent: the office whose id/name matches this office's parent_office field
    let parent = null;
    if (office.parent_office) {
      parent =
        officesData.find(
          (o) =>
            o.id === office.parent_office ||
            normalize(o.name) === normalize(office.parent_office)
        ) || null;
    }

    // Find children: offices that list this office's id or name as their parent_office
    const children = officesData.filter(
      (o) =>
        o.id !== id &&
        o.parent_office &&
        (o.parent_office === id ||
          normalize(o.parent_office) === normalize(office.name))
    );

    res.json({ success: true, data: { parent, children } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/categories
 * Returns the full category list with slugs, labels, and icons.
 */
app.get("/api/categories", (req, res) => {
  try {
    const categories = [
      { slug: "all", label: "All Offices", icon: "🏛️" },
      { slug: "collectorate", label: "District Collector", icon: "🏢" },
      { slug: "tehsil", label: "Tehsil / SDM", icon: "📋" },
      { slug: "rto", label: "RTO / Transport", icon: "🚗" },
      { slug: "municipal", label: "Municipal Corp.", icon: "🏙️" },
      { slug: "police", label: "Police & Security", icon: "👮" },
      { slug: "health", label: "Health & Medical", icon: "🏥" },
      { slug: "education", label: "Education Dept", icon: "🎓" },
      { slug: "pwd", label: "PWD (Public Works)", icon: "🏗️" },
      { slug: "phed", label: "PHED (Water Works)", icon: "🚰" },
      { slug: "electricity", label: "Electricity Board", icon: "⚡" },
      { slug: "court", label: "Court & Judiciary", icon: "⚖️" },
      { slug: "land", label: "Land & Revenue", icon: "📜" },
      { slug: "passport", label: "Passport Service", icon: "🛂" },
      { slug: "registration", label: "Registration & Stamps", icon: "📑" },
      { slug: "employment", label: "Employment Exchange", icon: "💼" },
      { slug: "incometax", label: "Income Tax", icon: "💰" },
      { slug: "postoffice", label: "Post Office", icon: "📮" },
      { slug: "labour", label: "Labour Office", icon: "👷" },
      { slug: "food_supply", label: "Food & Civil Supply", icon: "🌾" },
      { slug: "block", label: "Block Office", icon: "🌾" },
      // ── New categories ────────────────────────────────────────────────────
      { slug: "hospital", label: "Government Hospitals", icon: "🏥" },
      { slug: "bank", label: "Govt Banks & RRBs", icon: "🏦" },
      { slug: "forest", label: "Forest & Wildlife", icon: "🌳" },
      { slug: "agriculture", label: "Agriculture & Allied", icon: "🌾" },
      { slug: "social_welfare", label: "Social Welfare", icon: "🤝" },
      { slug: "fire", label: "Fire & Emergency", icon: "🚒" },
      { slug: "emitra", label: "e-Mitra / CSC Centres", icon: "💻" },
      { slug: "treasury", label: "Treasury Offices", icon: "🏦" },
      { slug: "excise", label: "Excise Department", icon: "🏺" },
      { slug: "mining", label: "Mining Department", icon: "⛏️" },
      { slug: "cooperative", label: "Cooperative Societies", icon: "🤝" },
    ];
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/districts
 * Returns available districts with stats from the Rajasthan module.
 */
app.get("/api/districts", (req, res) => {
  try {
    const rajStats = getRajasthanStats();
    res.json({
      success: true,
      data: rajStats,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/districts/:slug
 * Returns detailed info for a specific district:
 *   - offices list for that district
 *   - stats: office count, officer count, categories breakdown
 */
app.get("/api/districts/:slug", (req, res) => {
  try {
    const slug = normalize(req.params.slug);

    const districtOffices = officesData.filter(
      (o) =>
        normalize(o.district || "") === slug ||
        normalize(o.city || "") === slug
    );

    if (districtOffices.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "District not found or has no offices" });
    }

    // Officer count
    const officerCount = districtOffices.reduce(
      (sum, o) => sum + (Array.isArray(o.officers) ? o.officers.length : 0),
      0
    );

    // Categories breakdown
    const catMap = {};
    districtOffices.forEach((o) => {
      const cat = o.category || "other";
      catMap[cat] = (catMap[cat] || 0) + 1;
    });
    const categoriesBreakdown = Object.entries(catMap).map(([slug, count]) => ({
      slug,
      count,
    }));

    res.json({
      success: true,
      data: {
        district: req.params.slug,
        offices: districtOffices,
        stats: {
          office_count: districtOffices.length,
          officer_count: officerCount,
          categories: categoriesBreakdown,
        },
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/departments
 * Returns distinct list of government departments with counts.
 */
app.get("/api/departments", (req, res) => {
  try {
    const deptMap = {};
    officesData.forEach((o) => {
      const d = o.department || "Other";
      deptMap[d] = (deptMap[d] || 0) + 1;
    });

    const list = Object.keys(deptMap)
      .map((k) => ({ name: k, count: deptMap[k] }))
      .sort((a, b) => b.count - a.count);

    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/cities
 * Returns distinct cities available.
 */
app.get("/api/cities", (req, res) => {
  try {
    const cities = [...new Set(officesData.map((o) => o.city))].sort();
    res.json({ success: true, data: cities });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/officers
 * Search all officers across all offices.
 * Query params:
 *   - q           (string) : search by officer name, designation, or service
 *   - district    (string) : filter by district
 *   - designation (string) : filter by designation
 * Returns: list of { officer, office_id, office_name, district }
 */
app.get("/api/officers", (req, res) => {
  try {
    const { q, district, designation } = req.query;
    const results = [];

    officesData.forEach((office) => {
      if (!Array.isArray(office.officers)) return;

      // Apply district filter at office level
      if (
        district &&
        !normalize(office.district || "").includes(normalize(district)) &&
        !normalize(office.city || "").includes(normalize(district))
      ) {
        return;
      }

      office.officers.forEach((officer) => {
        // Apply designation filter
        if (
          designation &&
          !normalize(officer.designation || "").includes(normalize(designation))
        ) {
          return;
        }

        // Apply text search across name, designation, service
        if (q) {
          const term = normalize(q);
          const matches =
            normalize(officer.name || "").includes(term) ||
            normalize(officer.designation || "").includes(term) ||
            normalize(officer.service || "").includes(term);
          if (!matches) return;
        }

        results.push({
          officer,
          office_id: office.id,
          office_name: office.name,
          district: office.district || office.city || null,
        });
      });
    });

    res.json({ success: true, count: results.length, data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/search
 * Global search across offices AND officers.
 * Query param: q (required)
 * Returns: { offices: [...], officers: [...] }
 */
app.get("/api/search", (req, res) => {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) {
      return res.status(400).json({ success: false, message: "Query param 'q' is required" });
    }

    const term = normalize(q);

    // ── Search offices ────────────────────────────────────────────────────
    const matchedOffices = officesData.filter((o) => {
      return (
        normalize(o.name).includes(term) ||
        normalize(o.address || "").includes(term) ||
        normalize(o.type || "").includes(term) ||
        normalize(o.city || "").includes(term) ||
        normalize(o.district || "").includes(term) ||
        normalize(o.department || "").includes(term) ||
        normalize(o.state || "").includes(term) ||
        normalize(o.phone || "").includes(term) ||
        (o.services && o.services.some((s) => normalize(s).includes(term)))
      );
    });

    // ── Search officers ───────────────────────────────────────────────────
    const matchedOfficers = [];
    officesData.forEach((office) => {
      if (!Array.isArray(office.officers)) return;
      office.officers.forEach((officer) => {
        const matches =
          normalize(officer.name || "").includes(term) ||
          normalize(officer.designation || "").includes(term) ||
          normalize(officer.service || "").includes(term) ||
          normalize(officer.phone || "").includes(term) ||
          normalize(officer.email || "").includes(term);
        if (matches) {
          matchedOfficers.push({
            officer,
            office_id: office.id,
            office_name: office.name,
            district: office.district || office.city || null,
          });
        }
      });
    });

    res.json({
      success: true,
      data: {
        offices: matchedOffices,
        officers: matchedOfficers,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/stats
 * Summary stats for front page counters.
 * Includes district count from the Rajasthan module.
 */
app.get("/api/stats", (req, res) => {
  try {
    const categoryCount = [...new Set(officesData.map((o) => o.category))].length;
    const cityCount = [...new Set(officesData.map((o) => o.city))].length;
    const officerCount = officesData.reduce(
      (sum, o) => sum + (Array.isArray(o.officers) ? o.officers.length : 0),
      0
    );

    // District count from Rajasthan module
    let districtCount = 0;
    try {
      const rajStats = getRajasthanStats();
      districtCount = Array.isArray(rajStats) ? rajStats.length : 0;
    } catch (_) {
      districtCount = [...new Set(officesData.map((o) => o.district).filter(Boolean))].length;
    }

    res.json({
      success: true,
      data: {
        total_offices: officesData.length,
        total_officers: officerCount,
        categories: categoryCount,
        cities: cityCount,
        districts: districtCount,
        states: [...new Set(officesData.map((o) => o.state))].length,
        rajasthan_offices: officesData.filter(
          (o) => o.state === "Rajasthan" || o.city === "Jaipur" || o.city === "Ajmer"
        ).length,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * GET /api/export
 * Download official import/export files (JSON or CSV).
 * Query params: ?format=json | csv
 */
app.get("/api/export", (req, res) => {
  try {
    const format = (req.query.format || "json").toLowerCase();
    const importsDir = path.join(__dirname, "data/imports");

    if (format === "csv") {
      const file = path.join(importsDir, "rajasthan_ajmer_jaipur.csv");
      if (!fs.existsSync(file)) exportToCSV(file);
      return res.download(file, "rajasthan_ajmer_jaipur_offices.csv");
    }

    const file = path.join(importsDir, "rajasthan_ajmer_jaipur.json");
    if (!fs.existsSync(file)) exportToJSON(file);
    return res.download(file, "rajasthan_ajmer_jaipur_offices.json");
  } catch (err) {
    res.status(500).json({ success: false, message: "Export failed" });
  }
});

// ── Admin Routes ─────────────────────────────────────────────────────────────

/**
 * POST /api/admin/offices
 * Add a new office (runtime only — not persisted to disk).
 * Requires x-admin-token header.
 * Body: office object (without id — auto-assigned).
 * Returns: { success: true, data: newOffice }
 */
app.post("/api/admin/offices", requireAdmin, (req, res) => {
  try {
    const body = req.body;
    if (!body || !body.name) {
      return res.status(400).json({ success: false, message: "Office name is required" });
    }

    const maxId = officesData.reduce((max, o) => Math.max(max, o.id || 0), 0);
    const newOffice = { ...body, id: maxId + 1 };
    officesData.push(newOffice);

    res.status(201).json({ success: true, data: newOffice });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * PUT /api/admin/offices/:id
 * Update an existing office by merging supplied fields.
 * Requires x-admin-token header.
 * Returns: updated office object.
 */
app.put("/api/admin/offices/:id", requireAdmin, (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const idx = officesData.findIndex((o) => o.id === id);

    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Office not found" });
    }

    // Prevent overriding id via body
    const { id: _ignored, ...updates } = req.body;
    officesData[idx] = { ...officesData[idx], ...updates };

    res.json({ success: true, data: officesData[idx] });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * DELETE /api/admin/offices/:id
 * Delete an office (runtime only).
 * Requires x-admin-token header.
 * Returns: { success: true, message: "Deleted" }
 */
app.delete("/api/admin/offices/:id", requireAdmin, (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const idx = officesData.findIndex((o) => o.id === id);

    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Office not found" });
    }

    officesData.splice(idx, 1);
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/**
 * POST /api/admin/verify/:id
 * Mark an office as verified.
 * Requires x-admin-token header.
 * Sets verification_status = "verified" and last_verified = current month (YYYY-MM).
 * Returns: updated office object.
 */
app.post("/api/admin/verify/:id", requireAdmin, (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const idx = officesData.findIndex((o) => o.id === id);

    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Office not found" });
    }

    const now = new Date();
    const lastVerified = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

    officesData[idx] = {
      ...officesData[idx],
      verification_status: "verified",
      last_verified: lastVerified,
    };

    res.json({ success: true, data: officesData[idx] });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ── Fallback: serve index.html for unmatched non-API routes ──────────────────
app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ success: false, message: "Route not found" });
  }
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// ── Start server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Government Office Locator API running on port ${PORT}`);
  console.log(`   ➜ http://localhost:${PORT}/api/offices`);
  console.log(`   ➜ http://localhost:${PORT}/api/officers`);
  console.log(`   ➜ http://localhost:${PORT}/api/districts`);
  console.log(`   ➜ http://localhost:${PORT}/api/departments`);
  console.log(`   ➜ http://localhost:${PORT}/api/categories`);
  console.log(`   ➜ http://localhost:${PORT}/api/cities`);
  console.log(`   ➜ http://localhost:${PORT}/api/search`);
  console.log(`   ➜ http://localhost:${PORT}/api/stats\n`);
});
