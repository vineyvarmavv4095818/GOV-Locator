# 🏛️ GOV Locator — Government Office Locator Web Application

A premium, map-based web application that helps Indian citizens instantly find government administrative offices — District Collector, RTO, Municipal Corporation, Tehsil, Passport Seva Kendra, Police, Courts, and 30+ more.

> 🎓 **College Project** — built by a team of three members (see [Team & Responsibilities](#-team--responsibilities)).

---

## 🖼️ Features

- 🗺️ **Interactive Google Maps** with custom emoji markers per office type
- 🔍 **Real-time search** by office name, city, or service
- 📂 **15 category filters** — Collector, RTO, Municipal, Tehsil, Police, Passport, Court, etc.
- 🏙️ **City-based filtering**
- 📋 **Office Detail Panel** — address, phone, email, working hours, landmark, services, directions
- 📍 **Get Directions** button (Google Maps navigation)
- 📊 **Live stats counter** — 32 offices, 15 categories, 7 cities, 3 states
- 🌙 **Premium dark-mode UI** with glassmorphism, gradients, and micro-animations
- ⚡ **Offline-resilient** — works without backend using built-in fallback data
- 📱 **Fully responsive** — mobile, tablet, desktop

---

## 📁 Project Structure

```
gov-locator/
├── client/                  # Frontend (HTML + CSS + JS)
│   ├── index.html           # Main HTML page
│   ├── style.css            # Premium dark-mode stylesheet
│   └── app.js               # App logic (map, search, filters, detail panel)
│
└── server/                  # Backend (Node.js + Express)
    ├── index.js             # Express server with all API routes
    ├── package.json         # Dependencies
    └── data/
        └── offices.js       # 32 government offices dataset
```

---

## 🚀 How to Run Locally

### Prerequisites
- **Node.js** v16+ — https://nodejs.org/

### Step 1: Start the Backend Server

```bash
# Navigate to the server folder
cd server

# Install dependencies (only needed once)
npm install

# Start the server
node index.js
```

You should see:
```
🚀 Government Office Locator API running on port 5000
   ➜ http://localhost:5000/api/offices
   ➜ http://localhost:5000/api/categories
   ➜ http://localhost:5000/api/cities
```

> ✅ Keep this terminal window open while using the app.

### Step 2: Open the Frontend

Open `client/index.html` directly in your browser (Chrome / Edge), or drag the file into the browser window.

### ✅ That's it! The app is running.

> **Note:** If the backend is not running, the app automatically uses built-in fallback data (15 offices) — the map and all features still work.

---

## 🔑 Google Maps API Key Setup

This app needs a Google Maps JavaScript API key.

1. Get a key from the [Google Cloud Console](https://console.cloud.google.com/) (enable **Maps JavaScript API**).
2. Open `client/index.html` and replace `YOUR_API_KEY` in the Maps script tag with your key.
3. Restrict the key (HTTP referrers + Maps JavaScript API only) so it can't be misused.

> ⚠️ Never commit a real, unrestricted API key to a public repository.

---

## 🌐 API Endpoints

| Method | Endpoint                      | Description                    |
|--------|-------------------------------|--------------------------------|
| GET    | `/api/offices`                | Get all offices                |
| GET    | `/api/offices?category=rto`   | Filter by category             |
| GET    | `/api/offices?city=Bhopal`    | Filter by city                 |
| GET    | `/api/offices?q=passport`     | Search by keyword              |
| GET    | `/api/offices/:id`            | Get single office by ID        |
| GET    | `/api/categories`             | Get all category definitions   |
| GET    | `/api/cities`                 | Get distinct cities            |
| GET    | `/api/stats`                  | Get summary stats              |

**Example:**
```
http://localhost:5000/api/offices?category=rto&city=Bhopal
```

---

## 🗂️ Office Categories Available

| Category      | Label               | Emoji |
|---------------|---------------------|-------|
| collectorate  | District Collector  | 🏢    |
| tehsil        | Tehsil / SDM        | 📋    |
| rto           | RTO                 | 🚗    |
| municipal     | Municipal Corp.     | 🏙️    |
| block         | Block Office        | 🌾    |
| police        | Police              | 👮    |
| passport      | Passport Service    | 🛂    |
| court         | Court               | ⚖️    |
| incometax     | Income Tax          | 💰    |
| postoffice    | Post Office         | 📮    |
| labour        | Labour Office       | 👷    |
| food_supply   | Food & Civil Supply | 🥛    |
| electricity   | Electricity Board   | ⚡    |
| health        | Health Dept.        | 🏥    |
| land          | Land Records        | 📜    |

---

## 🏗️ Tech Stack

| Layer    | Technology                               |
|----------|------------------------------------------|
| Frontend | HTML5, Vanilla CSS, Vanilla JavaScript   |
| Map      | Google Maps JavaScript API               |
| Backend  | Node.js + Express                        |
| Database | In-memory JS array (no DB setup needed)  |
| Design   | Dark Mode, Glassmorphism, CSS Animations |
| Fonts    | Inter + Plus Jakarta Sans (Google Fonts) |

---

## 👥 Team & Responsibilities

This project was designed and built by three team members, each owning a clear part of the system.

| Member | Role | Responsibilities |
|--------|------|------------------|
| **Member 1 — [Vaibhav kumar]** | System Designer & Backend Developer | • Overall architecture, tech stack selection and folder structure<br>• REST API design and Express server (`server/index.js`)<br>• Office data model and dataset of 32 offices (`server/data/offices.js`)<br>• Implementation of all API endpoints (offices, categories, cities, stats, search/filter) |
| **Member 2 — [Vinay verma]** | Frontend Developer & UI/UX Designer | • HTML structure and responsive layout (`client/index.html`)<br>• Premium dark-mode styling, glassmorphism and animations (`client/style.css`)<br>• Google Maps integration with custom emoji markers<br>• Search bar, category/city filters and Office Detail Panel (`client/app.js`)<br>• "Get Directions" and "My Location" features |
| **Member 3 — [Vaibhav singh deshwal]** | Integrator, Tester & Documentation Lead | • Connecting frontend with backend APIs<br>• Offline fallback logic (built-in data of 15 offices)<br>• Testing filters, search, marker sync and responsiveness<br>• Bug fixing and quality checks<br>• README, project report, GitHub repository setup and presentation |

### 🤝 Shared Responsibilities
- Collecting and verifying government office data (addresses, phone numbers, working hours)
- Code reviews and weekly team discussions
- Final project demo and viva preparation

---

## 🧪 Tested Features

- [x] Map loads with all 32 markers
- [x] Category filter (e.g., RTO → 3 offices shown correctly)
- [x] City filter works
- [x] Search by name, city, service
- [x] Office detail panel (address, hours, services, directions)
- [x] Hero search bar triggers map filter
- [x] Offline fallback when backend is not running
- [x] "My Location" button
- [x] "Get Directions" opens Google Maps navigation
- [x] Responsive on mobile & desktop

---

## 🎯 Digital India Mission

GOV Locator supports Digital India & e-Governance by making government office information instantly accessible to every citizen, reducing confusion, saving time, and improving transparency.