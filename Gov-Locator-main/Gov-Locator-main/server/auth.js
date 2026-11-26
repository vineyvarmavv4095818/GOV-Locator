const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const USERS_FILE = path.join(__dirname, "data", "users.json");
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function ensureStore() {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, "[]", "utf8");
  }
}

function loadUsers() {
  ensureStore();
  try {
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPassword(password, salt, hash) {
  const test = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(hash, "hex");
  if (test.length !== stored.length) return false;
  return crypto.timingSafeEqual(test, stored);
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function signup({ name, email, password }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (cleanName.length < 2) {
    return { ok: false, status: 400, message: "Please enter your full name." };
  }
  if (!isValidEmail(cleanEmail)) {
    return { ok: false, status: 400, message: "Please enter a valid email address." };
  }
  if (cleanPass.length < 8) {
    return { ok: false, status: 400, message: "Password must be at least 8 characters." };
  }

  const users = loadUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, status: 409, message: "An account with this email already exists." };
  }

  const { salt, hash } = hashPassword(cleanPass);
  const user = {
    id: crypto.randomUUID(),
    name: cleanName,
    email: cleanEmail,
    salt,
    hash,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);

  const token = createSession(user);
  return { ok: true, user: publicUser(user), token };
}

function login({ email, password }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (!isValidEmail(cleanEmail) || !cleanPass) {
    return { ok: false, status: 400, message: "Email and password are required." };
  }

  const users = loadUsers();
  const user = users.find((u) => u.email === cleanEmail);
  if (!user || !verifyPassword(cleanPass, user.salt, user.hash)) {
    return { ok: false, status: 401, message: "Incorrect email or password." };
  }

  const token = createSession(user);
  return { ok: true, user: publicUser(user), token };
}

const sessions = new Map();

function createSession(user) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, {
    userId: user.id,
    expiresAt: Date.now() + SESSION_TTL_MS,
  });
  return token;
}

function destroySession(token) {
  if (token) sessions.delete(token);
}

function getUserFromToken(token) {
  if (!token) return null;
  const session = sessions.get(token);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return null;
  }
  const users = loadUsers();
  const user = users.find((u) => u.id === session.userId);
  return user ? publicUser(user) : null;
}

function extractToken(req) {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) return header.slice(7).trim();
  return req.headers["x-auth-token"] || "";
}

module.exports = {
  signup,
  login,
  destroySession,
  getUserFromToken,
  extractToken,
};
