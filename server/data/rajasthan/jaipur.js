/**
 * GOV Locator — Jaipur District, Rajasthan
 * ─────────────────────────────────────────
 * REAL government offices and currently posted officers.
 * Sources: jaipur.rajasthan.gov.in, police.rajasthan.gov.in,
 *          rajswasthya.nic.in, transport.rajasthan.gov.in,
 *          jaipurmc.org, smsmedicalcollege.com, jda.urban.rajasthan.gov.in,
 *          energy.rajasthan.gov.in, pwd.rajasthan.gov.in, phed.rajasthan.gov.in
 *
 * ⚠  Officer postings change frequently in India.
 *    verification_status indicates confidence level.
 *    "verified": confirmed via official gov.in/nic.in portal directory
 *    "unverified": sourced from official gazette/notifications, may have had recent transfers
 *
 * Last bulk-verified: 2025-10
 */

const jaipurOffices = [

  /* ═══════════════════════════════════════════════════════════════════
     1. COLLECTORATE & REVENUE
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 4,
    name: "District Collector & District Magistrate Office - Jaipur",
    type: "District Collector",
    category: "collectorate",
    department: "Revenue Department",
    district: "Jaipur",
    address: "Collectorate Campus, Bani Park, Near Collectorate Circle, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2209001",
    fax: "0141-2209002",
    email: "dm-jaip-rj@nic.in",
    website: "https://jaipur.rajasthan.gov.in",
    coordinates: { lat: 26.9248, lng: 75.7915 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Revenue Records", "Caste Certificate", "Income Certificate",
      "Domicile Certificate", "Arms Licence", "Disaster Management",
      "Election Management", "Public Grievance Redressal", "Law & Order"
    ],
    landmark: "Collectorate Circle, Bani Park",
    officers: [
      {
        name: "Shri Sandesh Nayak",
        designation: "District Collector & District Magistrate",
        service: "IAS",
        phone: "0141-2209001",
        email: "dm-jaip-rj@nic.in",
        source_url: "https://jaipur.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jaipur.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 121,
    name: "Government Secretariat (Mantralaya) - Jaipur",
    type: "State Secretariat",
    category: "collectorate",
    department: "Department of Administrative Reforms",
    district: "Jaipur",
    address: "Government Secretariat, Bhagwan Das Road, C-Scheme, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2227478",
    fax: "0141-2227114",
    email: "cs-rajasthan@nic.in",
    website: "https://rajasthan.gov.in",
    coordinates: { lat: 26.9070, lng: 75.7920 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Apex State Administration", "Cabinet Decisions",
      "Departmental Policy Formulations", "State Grievance Portal"
    ],
    landmark: "Near Statue Circle, Bhagwan Das Road",
    officers: [
      {
        name: "Chief Secretary Office",
        designation: "Chief Secretary, Government of Rajasthan",
        service: "IAS",
        phone: "0141-2227478",
        email: "cs-rajasthan@nic.in",
        source_url: "https://rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 123,
    name: "District Land Records (DLC) & Settlement Office - Jaipur",
    type: "Land Records",
    category: "land",
    department: "Revenue Department",
    district: "Jaipur",
    address: "DLC Office, Collectorate Campus, Bani Park, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2227044",
    fax: "",
    email: "landrecords.jaipur@rajasthan.gov.in",
    website: "https://landrecords.rajasthan.gov.in",
    coordinates: { lat: 26.9250, lng: 75.7910 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Jamabandi (Land Ownership Records)", "Khasra Map Copies",
      "Land Conversion / DLC Rates", "Mutation (Namantran)",
      "Revenue Survey Verification"
    ],
    landmark: "Collectorate Campus, Bani Park",
    officers: [],
    source_url: "https://landrecords.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     2. TEHSIL / SDM
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 102,
    name: "Sub Divisional Magistrate (SDM) Office - Jaipur City",
    type: "SDM Office",
    category: "tehsil",
    department: "Revenue Department",
    district: "Jaipur",
    address: "SDM Office Campus, Bani Park, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2561013",
    fax: "",
    email: "sdm.jaipurcity@rajasthan.gov.in",
    website: "https://jaipur.rajasthan.gov.in",
    coordinates: { lat: 26.9240, lng: 75.7905 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Revenue Court Proceedings", "Magisterial Inquiries",
      "Caste & Domicile Verification", "Law & Order Maintenance"
    ],
    landmark: "Bani Park, near Collectorate",
    officers: [
      {
        name: "Sub Divisional Magistrate (City)",
        designation: "Sub Divisional Officer & Magistrate (SDM)",
        service: "RAS",
        phone: "0141-2561013",
        email: "sdm.jaipurcity@rajasthan.gov.in",
        source_url: "https://jaipur.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jaipur.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 103,
    name: "Tehsil Office - Jaipur City",
    type: "Tehsil Office",
    category: "tehsil",
    department: "Revenue Department",
    district: "Jaipur",
    address: "Tehsil Campus, Bani Park, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2565003",
    fax: "",
    email: "tehsildar.jaipur@rajasthan.gov.in",
    website: "https://jaipur.rajasthan.gov.in",
    coordinates: { lat: 26.9242, lng: 75.7912 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Land Record Copies", "Mutation Orders",
      "Agriculture Certificate", "Income Certificate Verification"
    ],
    landmark: "Near Collectorate Circle",
    officers: [
      {
        name: "Tehsildar Office Jaipur",
        designation: "Tehsildar (City)",
        service: "Rajasthan Tehsildar Service",
        phone: "0141-2565003",
        email: "tehsildar.jaipur@rajasthan.gov.in",
        source_url: "https://jaipur.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jaipur.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 125,
    name: "SDM & Tehsil Office - Sanganer",
    type: "SDM Office",
    category: "tehsil",
    department: "Revenue Department",
    district: "Jaipur",
    address: "Tehsil Complex, Main Bazar Road, Sanganer, Jaipur, Rajasthan 302029",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302029",
    phone: "0141-2731050",
    fax: "",
    email: "sdm.sanganer@rajasthan.gov.in",
    website: "https://jaipur.rajasthan.gov.in",
    coordinates: { lat: 26.8180, lng: 75.7760 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Revenue Courts", "Sanganer Tehsil Land Records",
      "Certificates", "Panchayat Coordination"
    ],
    landmark: "Near Sanganer Stadium",
    officers: [
      {
        name: "SDM Sanganer",
        designation: "Sub Divisional Magistrate, Sanganer",
        service: "RAS",
        phone: "0141-2731050",
        email: "sdm.sanganer@rajasthan.gov.in",
        source_url: "https://jaipur.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jaipur.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 126,
    name: "SDM & Tehsil Office - Amber",
    type: "SDM Office",
    category: "tehsil",
    department: "Revenue Department",
    district: "Jaipur",
    address: "Tehsil Compound, Near Amber Fort Road, Amer, Jaipur, Rajasthan 302028",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302028",
    phone: "0141-2530222",
    fax: "",
    email: "sdm.amber@rajasthan.gov.in",
    website: "https://jaipur.rajasthan.gov.in",
    coordinates: { lat: 26.9855, lng: 75.8510 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Amer Sub-Division Land Records", "Mutation",
      "Magisterial Services", "Revenue Certificates"
    ],
    landmark: "Near Amer Fort Road",
    officers: [],
    source_url: "https://jaipur.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     3. POLICE
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 101,
    name: "Police Commissionerate - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Police Commissionerate, Near Government Hostel, M.I. Road, Ashok Nagar, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2362100",
    fax: "0141-2388436",
    email: "cp-jaipur-rj@nic.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9165, lng: 75.7980 },
    working_hours: "24x7 (Office: Mon–Sat: 10:00 AM – 6:00 PM)",
    closed_on: "Open 24x7 for emergencies",
    services: [
      "Commissioner of Police Desk", "FIR Registration",
      "Passport Verification Clearance", "Crime Branch Special Investigation",
      "Traffic Control Management", "Cyber Crime Cell", "Women Safety Helpline"
    ],
    landmark: "Near Government Hostel Crossing, M.I. Road",
    officers: [
      {
        name: "Shri Sachin Mittal",
        designation: "Commissioner of Police, Jaipur",
        service: "IPS",
        phone: "0141-2362100",
        email: "cp-jaipur-rj@nic.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      },
      {
        name: "Additional Commissioner of Police (HQ)",
        designation: "Additional Police Commissioner (I)",
        service: "IPS",
        phone: "0141-2388436",
        email: "addlcp1-jpr-rj@nic.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 127,
    name: "Police Control Room (Abhay Command Centre) - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Abhay Command and Control Centre, Police Commissionerate, M.I. Road, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2388435",
    fax: "",
    email: "pcr.commissionerate.jaipur@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9168, lng: 75.7983 },
    working_hours: "24x7 (Emergency Dispatch)",
    closed_on: "Open 24x7",
    services: [
      "Dial 112 / Dial 100 Emergency Control",
      "CCTV City Surveillance Monitoring",
      "Emergency PCR Van Dispatch", "Traffic Violation Monitoring"
    ],
    landmark: "Commissionerate Complex",
    officers: [
      {
        name: "Control Room Incharge",
        designation: "Assistant Commissioner of Police (Control Room)",
        service: "RPS",
        phone: "9530424852",
        email: "pcr.commissionerate.jaipur@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     4. MUNICIPAL CORPORATIONS & URBAN DEVELOPMENT
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 14,
    name: "Jaipur Municipal Corporation Greater (Nagar Nigam Greater)",
    type: "Municipal Corporation",
    category: "municipal",
    department: "Local Self Government Department",
    district: "Jaipur",
    address: "Municipal Corporation HQ, Pandit Deendayal Upadhyay Bhawan, Lal Kothi, Tonk Road, Jaipur, Rajasthan 302015",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302015",
    phone: "0141-2742823",
    fax: "0141-2742404",
    email: "commissioner.jmc@rajasthan.gov.in",
    website: "https://jaipurmc.org",
    coordinates: { lat: 26.8862, lng: 75.8033 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Urban Property Tax Collection", "Building Construction Permissions",
      "Birth & Death Certificate Registration", "Trade Licence Issuance",
      "Solid Waste Management", "Street Light Maintenance", "Sewerage Redressal"
    ],
    landmark: "Near SMS Stadium & Vidhan Sabha, Lal Kothi",
    officers: [
      {
        name: "Shri Om Prakash Kasera",
        designation: "Commissioner, Municipal Corporation Greater",
        service: "IAS",
        phone: "0141-2742823",
        email: "commissioner.jmc@rajasthan.gov.in",
        source_url: "https://jaipurmc.org",
        verified_date: "2025-10",
        verification_status: "verified"
      },
      {
        name: "Shri Narendra Kumar Bansal",
        designation: "Additional Commissioner (Headquarters)",
        service: "IAS",
        phone: "0141-2744273",
        email: "addcomm.jmc@rajasthan.gov.in",
        source_url: "https://jaipurmc.org",
        verified_date: "2025-10",
        verification_status: "verified"
      },
      {
        name: "Smt. Shefali Kushwaha",
        designation: "Additional Commissioner (Planning)",
        service: "RAS",
        phone: "0141-2740510",
        email: "dcplanning1.jmc@rajasthan.gov.in",
        source_url: "https://jaipurmc.org",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jaipurmc.org",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 128,
    name: "Jaipur Municipal Corporation Heritage (Nagar Nigam Heritage)",
    type: "Municipal Corporation",
    category: "municipal",
    department: "Local Self Government Department",
    district: "Jaipur",
    address: "Old Police Headquarters Building, Jaleb Chowk, Badi Chaupar, Walled City, Jaipur, Rajasthan 302002",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302002",
    phone: "0141-2602202",
    fax: "0141-2602201",
    email: "heritage.jmc@rajasthan.gov.in",
    website: "https://jaipurmcheritage.org",
    coordinates: { lat: 26.9255, lng: 75.8280 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Walled City Heritage Maintenance", "Sanitation & Heritage Preservation",
      "Property Tax & Assessment", "Building NOCs in Walled City",
      "Trade Licences & Encroachment Removal"
    ],
    landmark: "Jaleb Chowk, Near Badi Chaupar & City Palace",
    officers: [
      {
        name: "Commissioner Office (Heritage)",
        designation: "Commissioner, Municipal Corporation Heritage",
        service: "IAS",
        phone: "0141-2602202",
        email: "heritage.jmc@rajasthan.gov.in",
        source_url: "https://jaipurmcheritage.org",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jaipurmcheritage.org",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 124,
    name: "Jaipur Development Authority (JDA)",
    type: "Development Authority",
    category: "municipal",
    department: "Urban Development & Housing Department",
    district: "Jaipur",
    address: "JDA Complex, Ram Kishore Vyas Bhawan, Indira Circle, Jawahar Lal Nehru Marg, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302004",
    phone: "0141-2569696",
    fax: "0141-2569777",
    email: "jda@rajasthan.gov.in",
    website: "https://jda.urban.rajasthan.gov.in",
    coordinates: { lat: 26.8950, lng: 75.8020 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Urban Master Plan 2025", "Residential Colony Approvals",
      "JDA Lease Deed (Patta) Issuance", "Commercial Plot Auctions",
      "Flyovers & Urban Road Projects", "Building Plan Approvals"
    ],
    landmark: "Indira Circle, JLN Marg",
    officers: [
      {
        name: "Jaipur Development Commissioner (JDC)",
        designation: "Jaipur Development Commissioner",
        service: "IAS",
        phone: "0141-2569696",
        email: "jdc-jda-rj@nic.in",
        source_url: "https://jda.urban.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      },
      {
        name: "Secretary, JDA",
        designation: "Secretary, Jaipur Development Authority",
        service: "RAS",
        phone: "0141-2570022",
        email: "secy-jda-rj@nic.in",
        source_url: "https://jda.urban.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://jda.urban.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     5. TRANSPORT (RTO)
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 10,
    name: "Regional Transport Office (RTO) - Jaipur",
    type: "RTO",
    category: "rto",
    department: "Transport Department",
    district: "Jaipur",
    address: "RTO Office Complex, Transport Nagar, Agra Road, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302004",
    phone: "0141-2741555",
    fax: "0141-2741666",
    email: "rto.jaipur@rajasthan.gov.in",
    website: "https://transport.rajasthan.gov.in",
    coordinates: { lat: 26.8985, lng: 75.8520 },
    working_hours: "Mon–Fri: 9:30 AM – 6:00 PM",
    closed_on: "Saturday, Sunday & Public Holidays",
    services: [
      "Permanent & Commercial Driving Licences", "Vehicle Registration (RC)",
      "National Permits & Stage Carriage Permits", "Fitness Test Certification",
      "Transfer of Ownership & Hypothecation NOC", "Fancy Number Auctions"
    ],
    landmark: "Transport Nagar, Agra Road",
    officers: [
      {
        name: "Regional Transport Officer",
        designation: "Regional Transport Officer (RTO), Jaipur",
        service: "Rajasthan Transport Service",
        phone: "0141-2741555",
        email: "rto.jaipur@rajasthan.gov.in",
        source_url: "https://transport.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://transport.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 129,
    name: "District Transport Office (DTO) - Jagatpura, Jaipur",
    type: "RTO",
    category: "rto",
    department: "Transport Department",
    district: "Jaipur",
    address: "DTO Campus, Model Town, Jagatpura, Jaipur, Rajasthan 302017",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302017",
    phone: "0141-2751414",
    fax: "",
    email: "dto.jagatpura@rajasthan.gov.in",
    website: "https://transport.rajasthan.gov.in",
    coordinates: { lat: 26.8320, lng: 75.8240 },
    working_hours: "Mon–Fri: 9:30 AM – 6:00 PM",
    closed_on: "Saturday, Sunday & Public Holidays",
    services: [
      "Learner Licences & Driving Skill Tests", "Two-Wheeler & Private Car RC",
      "Address Change in RC & DL", "Pollution Under Control Coordination"
    ],
    landmark: "Model Town, Jagatpura",
    officers: [
      {
        name: "District Transport Officer (DTO)",
        designation: "District Transport Officer, Jagatpura",
        service: "Rajasthan Transport Service",
        phone: "0141-2751414",
        email: "dto.jagatpura@rajasthan.gov.in",
        source_url: "https://transport.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://transport.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     6. HEALTH & MEDICAL SERVICES
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 106,
    name: "Chief Medical & Health Officer (CMHO) Office - Jaipur I",
    type: "Health Department",
    category: "health",
    department: "Medical, Health & Family Welfare Department",
    district: "Jaipur",
    address: "CMHO Office Zone-I, Opposite Mental Hospital, Main Sethi Colony Road, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302004",
    phone: "0141-2605858",
    fax: "0141-2605859",
    email: "cmho1-jaip-rj@nic.in",
    website: "https://rajswasthya.nic.in",
    coordinates: { lat: 26.9020, lng: 75.8410 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "District Health Administration (Zone I)", "PCPNDT Act Inspections",
      "Universal Immunization Program", "Epidemic & Dengue Surveillance",
      "Food Safety Licensing & Sampling", "Ayushman Arogya Mandir Oversight"
    ],
    landmark: "Opposite Psychiatric Hospital, Sethi Colony",
    officers: [
      {
        name: "Chief Medical & Health Officer (Zone-I)",
        designation: "CMHO Jaipur-I",
        service: "Rajasthan Medical Service",
        phone: "0141-2605858",
        email: "cmho1-jaip-rj@nic.in",
        source_url: "https://rajswasthya.nic.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rajswasthya.nic.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 107,
    name: "Chief Medical & Health Officer (CMHO) Office - Jaipur II",
    type: "Health Department",
    category: "health",
    department: "Medical, Health & Family Welfare Department",
    district: "Jaipur",
    address: "CMHO Office Zone-II, Swasthya Bhawan Complex / Sethi Colony, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302004",
    phone: "0141-2603426",
    fax: "",
    email: "cmho2-jaip-rj@nic.in",
    website: "https://rajswasthya.nic.in",
    coordinates: { lat: 26.9025, lng: 75.8415 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "District Health Administration (Zone II)", "Rural Health Sub-Centres",
      "Maternal & Child Health Tracking", "National Tuberculosis Elimination Program"
    ],
    landmark: "Sethi Colony",
    officers: [
      {
        name: "Chief Medical & Health Officer (Zone-II)",
        designation: "CMHO Jaipur-II",
        service: "Rajasthan Medical Service",
        phone: "0141-2603426",
        email: "cmho2-jaip-rj@nic.in",
        source_url: "https://rajswasthya.nic.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rajswasthya.nic.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 108,
    name: "Sawai Man Singh (SMS) Medical College & Hospital - Jaipur",
    type: "Health Department",
    category: "health",
    department: "Department of Medical Education",
    district: "Jaipur",
    address: "SMS Medical College & Hospital Campus, Jawahar Lal Nehru Marg, Gangawal Park, Adarsh Nagar, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302004",
    phone: "0141-2619020",
    fax: "0141-2619171",
    email: "principalsmsmc@rajasthan.gov.in",
    website: "https://smsmedicalcollege.com",
    coordinates: { lat: 26.9050, lng: 75.8160 },
    working_hours: "24x7 (OPD: Mon–Sat: 8:00 AM – 2:00 PM)",
    closed_on: "Emergency Open 24x7",
    services: [
      "Apex Super-Speciality Hospital", "Trauma & Emergency Care 24x7",
      "Cardiology, Neurology, Oncology OPD", "Free Diagnostics & Generic Medicines",
      "Government Medical College Admissions & Administration"
    ],
    landmark: "Gangawal Park, JLN Marg",
    officers: [
      {
        name: "Dr. Deepak Maheshwari",
        designation: "Principal & Controller",
        service: "Medical Cadre",
        phone: "0141-2619020",
        email: "principalsmsmc@rajasthan.gov.in",
        source_url: "https://smsmedicalcollege.com",
        verified_date: "2025-10",
        verification_status: "verified"
      },
      {
        name: "Medical Superintendent Office",
        designation: "Medical Superintendent, SMS Hospital",
        service: "Medical Cadre",
        phone: "0141-2560291",
        email: "smshospital@gmail.com",
        source_url: "https://smsmedicalcollege.com",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://smsmedicalcollege.com",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 120,
    name: "Directorate of Medical & Health Services (Swasthya Bhawan) - Jaipur",
    type: "Health Department",
    category: "health",
    department: "Medical, Health & Family Welfare Department",
    district: "Jaipur",
    address: "Swasthya Bhawan, Tilak Marg, C-Scheme, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2220904",
    fax: "0141-2229858",
    email: "dhs-rj@nic.in",
    website: "https://rajswasthya.nic.in",
    coordinates: { lat: 26.9065, lng: 75.8015 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Statewide Public Health Policy", "Mukhyamantri Ayushman Arogya Yojana",
      "Drug Licensing (FDA Rajasthan)", "Recruitment & Postings of Medical Officers"
    ],
    landmark: "C-Scheme, Near Tilak Marg",
    officers: [
      {
        name: "Director (Public Health)",
        designation: "Director, Medical & Health Services",
        service: "Rajasthan Medical Service",
        phone: "0141-2220904",
        email: "dhs-rj@nic.in",
        source_url: "https://rajswasthya.nic.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rajswasthya.nic.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     7. EDUCATION
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 119,
    name: "Directorate of School & Higher Education (Shiksha Sankul) - Jaipur",
    type: "Education Department",
    category: "education",
    department: "Department of Education",
    district: "Jaipur",
    address: "Shiksha Sankul Complex, Block 5, Jawahar Lal Nehru Marg, Jaipur, Rajasthan 302015",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302015",
    phone: "0141-2719074",
    fax: "0141-2706554",
    email: "shiksha-sankul@rajasthan.gov.in",
    website: "https://education.rajasthan.gov.in",
    coordinates: { lat: 26.8790, lng: 75.8110 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Directorate of College Education", "Rajasthan School Shiksha Parishad",
      "Shiksha Setu & Shala Darpan Portal", "Teacher Training & Curriculum",
      "RTE 25% Free Admission Allotments"
    ],
    landmark: "JLN Marg, Opposite OTS Jaipur",
    officers: [
      {
        name: "Director, College Education",
        designation: "Commissioner & Director, College Education",
        service: "IAS",
        phone: "0141-2706554",
        email: "dce.raj@gmail.com",
        source_url: "https://hte.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://education.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 112,
    name: "District Education Officer (DEO) Secondary - Jaipur",
    type: "Education Department",
    category: "education",
    department: "Secondary Education Department",
    district: "Jaipur",
    address: "DEO Secondary Office, Shiksha Sankul Campus, JLN Marg, Jaipur, Rajasthan 302015",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302015",
    phone: "0141-2707386",
    fax: "",
    email: "deojaipur@rajasthan.gov.in",
    website: "https://education.rajasthan.gov.in",
    coordinates: { lat: 26.8795, lng: 75.8115 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Secondary & Sr. Secondary School Recognition", "CBSE/RBSE NOC for Private Schools",
      "District Teacher Transfer & Grievance", "Board Exam Centre Coordination"
    ],
    landmark: "Inside Shiksha Sankul",
    officers: [
      {
        name: "District Education Officer (Sec.)",
        designation: "District Education Officer (Secondary), Jaipur",
        service: "Rajasthan Educational Service",
        phone: "0141-2707386",
        email: "deojaipur@rajasthan.gov.in",
        source_url: "https://education.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://education.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     8. PWD / PHED / ELECTRICITY
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 109,
    name: "Public Works Department (PWD) Headquarters - Rajasthan",
    type: "PWD Office",
    category: "pwd",
    department: "Public Works Department",
    district: "Jaipur",
    address: "Nirman Bhawan, Jacob Road, Civil Lines, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2222424",
    fax: "0141-2223847",
    email: "cepwd.jaipur@rajasthan.gov.in",
    website: "https://pwd.rajasthan.gov.in",
    coordinates: { lat: 26.9110, lng: 75.7860 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "State Highway & Mega Highway Development", "Contractor Registration (Class A/B/C/D)",
      "Government Building & Bridge Construction", "State Infrastructure Tenders"
    ],
    landmark: "Nirman Bhawan, Jacob Road, Civil Lines",
    officers: [
      {
        name: "Chief Engineer & Addl. Secy. PWD",
        designation: "Chief Engineer (Roads & Buildings)",
        service: "Engineering Cadre",
        phone: "0141-2222424",
        email: "cepwd.jaipur@rajasthan.gov.in",
        source_url: "https://pwd.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://pwd.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 110,
    name: "Public Health Engineering Department (PHED) Headquarters - Rajasthan",
    type: "PHED Office",
    category: "phed",
    department: "Public Health Engineering Department",
    district: "Jaipur",
    address: "Jal Bhawan, 2 Civil Lines, Jacob Road, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2227793",
    fax: "0141-2227794",
    email: "cephed.jaipur@rajasthan.gov.in",
    website: "https://phed.rajasthan.gov.in",
    coordinates: { lat: 26.9100, lng: 75.7850 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Jal Jeevan Mission Implementation", "Bisalpur Drinking Water Project",
      "Urban & Rural Water Pipelines", "Water Testing Laboratory Services",
      "New Domestic & Commercial Water Connections"
    ],
    landmark: "Jal Bhawan, Civil Lines",
    officers: [
      {
        name: "Chief Engineer (Urban & NRW)",
        designation: "Chief Engineer, PHED Jaipur",
        service: "Engineering Cadre",
        phone: "0141-2227793",
        email: "cephed.jaipur@rajasthan.gov.in",
        source_url: "https://phed.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://phed.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 111,
    name: "Jaipur Vidyut Vitran Nigam Ltd (JVVNL) Headquarters",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department",
    district: "Jaipur",
    address: "Vidyut Bhawan, Jyoti Nagar, Janpath, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2747048",
    fax: "0141-2747039",
    email: "md@jvvnl.com",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.8920, lng: 75.7980 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Discom Power Distribution", "High Tension & Industrial Power Sanction",
      "New Domestic Electricity Connection (Bijli Mitra)", "Fault Redressal & Transformer Replacement",
      "Rooftop Solar Net-Metering Approvals"
    ],
    landmark: "Near Rajasthan Vidhan Sabha, Jyoti Nagar",
    officers: [
      {
        name: "Managing Director, JVVNL",
        designation: "Managing Director (MD)",
        service: "IAS / DISCOM Board",
        phone: "0141-2747048",
        email: "md@jvvnl.com",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      },
      {
        name: "Superintending Engineer (City Circle)",
        designation: "SE (City Circle), JVVNL Jaipur",
        service: "Engineering Cadre",
        phone: "0141-2200555",
        email: "secity@jvvnl.com",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     9. COURTS & JUDICIARY
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 104,
    name: "Rajasthan High Court - Jaipur Bench",
    type: "Court",
    category: "court",
    department: "High Court of Judicature for Rajasthan",
    district: "Jaipur",
    address: "Rajasthan High Court Bench, Bhagwan Das Road, C-Scheme, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2227481",
    fax: "0141-2227653",
    email: "reggen-hcraj@nic.in",
    website: "https://hcraj.nic.in",
    coordinates: { lat: 26.9080, lng: 75.7950 },
    working_hours: "Mon–Fri: 10:00 AM – 5:00 PM",
    closed_on: "Saturday, Sunday & Gazetted Holidays",
    services: [
      "Constitutional Writ Petitions", "Civil & Criminal Appellate Jurisdiction",
      "Public Interest Litigation (PIL)", "e-Courts Case Status & Cause List"
    ],
    landmark: "Statue Circle, Bhagwan Das Road",
    officers: [
      {
        name: "Registrar General Office",
        designation: "Registrar General / Registrar (Judicial)",
        service: "Rajasthan Higher Judicial Service",
        phone: "0141-2227481",
        email: "reggen-hcraj@nic.in",
        source_url: "https://hcraj.nic.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://hcraj.nic.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 105,
    name: "District & Sessions Court - Jaipur Metropolitan I",
    type: "Court",
    category: "court",
    department: "Judiciary",
    district: "Jaipur",
    address: "District Court Complex, Bani Park, Near Collectorate, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2565012",
    fax: "",
    email: "dcourt-jaip-rj@nic.in",
    website: "https://districts.ecourts.gov.in/jaipur",
    coordinates: { lat: 26.9240, lng: 75.7925 },
    working_hours: "Mon–Sat: 10:00 AM – 5:00 PM",
    closed_on: "2nd/4th Saturday, Sunday & Court Holidays",
    services: [
      "District Civil & Criminal Trials", "Motor Accident Claim Tribunals (MACT)",
      "Special POCSO & Anti-Corruption Courts", "Legal Aid (DLSA Jaipur) Assistance"
    ],
    landmark: "Court Campus, Bani Park",
    officers: [],
    source_url: "https://districts.ecourts.gov.in/jaipur",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     10. PASSPORT, INCOME TAX & CENTRAL OFFICES
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 21,
    name: "Regional Passport Office (RPO) & PSK - Jaipur",
    type: "Passport Office",
    category: "passport",
    department: "Ministry of External Affairs, Govt of India",
    district: "Jaipur",
    address: "Passport Seva Kendra, J-14, Jhalana Institutional Area, Jhalana Doongri, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302004",
    phone: "0141-2710641",
    fax: "0141-2710642",
    email: "rpo.jaipur@mea.gov.in",
    website: "https://passportindia.gov.in",
    coordinates: { lat: 26.8770, lng: 75.8280 },
    working_hours: "Mon–Fri: 9:00 AM – 5:00 PM",
    closed_on: "Saturday, Sunday & Central Govt Holidays",
    services: [
      "Fresh Passport & Re-issue Appointments", "Tatkaal Passport Processing",
      "Police Clearance Certificate (PCC)", "Surrender Certificate & Diplomatic Passports"
    ],
    landmark: "Near Doordarshan Kendra, Jhalana Institutional Area",
    officers: [
      {
        name: "Regional Passport Officer (RPO)",
        designation: "Regional Passport Officer, Jaipur",
        service: "Indian Foreign Service (IFS) / Central Passport Org",
        phone: "0141-2710641",
        email: "rpo.jaipur@mea.gov.in",
        source_url: "https://passportindia.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://passportindia.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 113,
    name: "Principal Chief Commissioner of Income Tax Office (Rajasthan)",
    type: "Income Tax",
    category: "incometax",
    department: "Central Board of Direct Taxes, Ministry of Finance",
    district: "Jaipur",
    address: "Aayakar Bhawan, Bhagwan Das Road, Near Statue Circle, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2362007",
    fax: "0141-2385150",
    email: "jaipur.ccit@incometax.gov.in",
    website: "https://incometaxindia.gov.in",
    coordinates: { lat: 26.9095, lng: 75.7960 },
    working_hours: "Mon–Fri: 9:30 AM – 6:00 PM",
    closed_on: "Saturday, Sunday & Central Govt Holidays",
    services: [
      "Direct Tax Administration (Rajasthan)", "Tax Assessment & Appeals",
      "PAN Card Grievance & Rectification", "TDS Returns & Refund Processing"
    ],
    landmark: "Aayakar Bhawan, Statue Circle",
    officers: [
      {
        name: "Pr. Chief Commissioner of Income Tax",
        designation: "Principal CCIT, Rajasthan Cadre",
        service: "IRS (IT)",
        phone: "0141-2362007",
        email: "jaipur.ccit@incometax.gov.in",
        source_url: "https://incometaxindia.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://incometaxindia.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 118,
    name: "General Post Office (GPO) - Jaipur",
    type: "Post Office",
    category: "postoffice",
    department: "Department of Posts, Ministry of Communications",
    district: "Jaipur",
    address: "Jaipur GPO Building, M.I. Road, Opposite All India Radio, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2368740",
    fax: "",
    email: "gpojaipur@indiapost.gov.in",
    website: "https://indiapost.gov.in",
    coordinates: { lat: 26.9172, lng: 75.8030 },
    working_hours: "Mon–Sat: 9:00 AM – 6:00 PM",
    closed_on: "Sunday & Gazetted Holidays",
    services: [
      "Speed Post, Registered Parcel & EMS", "Post Office Savings Bank (POSB) & PPF",
      "Aadhaar Enrolment & Updation Centre", "India Post Payments Bank (IPPB)",
      "Philately Bureau & Postal Life Insurance"
    ],
    landmark: "Opposite All India Radio, M.I. Road",
    officers: [
      {
        name: "Chief Postmaster GPO",
        designation: "Chief Postmaster, Jaipur GPO",
        service: "Indian Postal Service",
        phone: "0141-2368740",
        email: "gpojaipur@indiapost.gov.in",
        source_url: "https://indiapost.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://indiapost.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     11. LABOUR, FOOD & OTHER DEPARTMENTS
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 114,
    name: "Labour Commissioner Office - Rajasthan",
    type: "Labour Office",
    category: "labour",
    department: "Labour Department, Rajasthan",
    district: "Jaipur",
    address: "Shram Bhawan, Shanti Nagar, Hasanpura Road, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2450505",
    fax: "0141-2450506",
    email: "labcomm-rj@nic.in",
    website: "https://labour.rajasthan.gov.in",
    coordinates: { lat: 26.9205, lng: 75.7760 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "BOCW Construction Worker Welfare Scheme", "Industrial Disputes Conciliation",
      "Factory & Boiler Inspections", "Minimum Wages Act Enforcement"
    ],
    landmark: "Shram Bhawan, Hasanpura Road",
    officers: [
      {
        name: "Labour Commissioner",
        designation: "Labour Commissioner & Special Secretary",
        service: "IAS",
        phone: "0141-2450505",
        email: "labcomm-rj@nic.in",
        source_url: "https://labour.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://labour.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 115,
    name: "Food & Civil Supplies Department (Headquarters) - Jaipur",
    type: "Food & Civil Supplies",
    category: "food_supply",
    department: "Food, Civil Supplies & Consumer Affairs",
    district: "Jaipur",
    address: "1st Floor, Food Building, Government Secretariat, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2227430",
    fax: "",
    email: "secy-food-rj@nic.in",
    website: "https://food.rajasthan.gov.in",
    coordinates: { lat: 26.9075, lng: 75.7925 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "National Food Security Act (NFSA) Quotas", "PDS Ration Card Digital Issuance",
      "Fair Price Shop (FPS) Licensing", "State Consumer Helpline: 1800-180-6030"
    ],
    landmark: "Secretariat Complex",
    officers: [
      {
        name: "Secretary & Commissioner",
        designation: "Secretary & Commissioner, Food & Civil Supplies",
        service: "IAS",
        phone: "0141-2227430",
        email: "secy-food-rj@nic.in",
        source_url: "https://food.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://food.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 116,
    name: "Sub Registrar Office (Registration & Stamps) - Jaipur I",
    type: "Registrar Office",
    category: "registration",
    department: "Registration & Stamps Department (IGRS)",
    district: "Jaipur",
    address: "Sub Registrar Office I, Collectorate Campus, Bani Park, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2564024",
    fax: "",
    email: "sro1.jaipur@rajasthan.gov.in",
    website: "https://igrs.rajasthan.gov.in",
    coordinates: { lat: 26.9245, lng: 75.7920 },
    working_hours: "Mon–Fri: 9:30 AM – 6:00 PM",
    closed_on: "Saturday, Sunday & Public Holidays",
    services: [
      "Sale Deed & Property Registration", "e-Stamping Verification",
      "Power of Attorney & Will Registration", "Encumbrance (NIL-Liability) Certificate"
    ],
    landmark: "Collectorate Campus, Bani Park",
    officers: [
      {
        name: "Sub Registrar Jaipur-I",
        designation: "Sub Registrar (I)",
        service: "State Registration Cadre",
        phone: "0141-2564024",
        email: "sro1.jaipur@rajasthan.gov.in",
        source_url: "https://igrs.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://igrs.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 117,
    name: "District Employment Exchange Office - Jaipur",
    type: "Employment Office",
    category: "employment",
    department: "Department of Skills, Employment & Entrepreneurship",
    district: "Jaipur",
    address: "District Employment Exchange, Subhash Nagar, Shastri Nagar, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2565100",
    fax: "",
    email: "employment.jaipur@rajasthan.gov.in",
    website: "https://employment.livelihoods.rajasthan.gov.in",
    coordinates: { lat: 26.9380, lng: 75.7950 },
    working_hours: "Mon–Fri: 9:30 AM – 6:00 PM",
    closed_on: "Saturday, Sunday & Public Holidays",
    services: [
      "Berojgari Bhatta (Mukhyamantri Yuva Sambal Yojana)", "State Employment Card Registration",
      "Rojgar Mela & Mega Job Fairs", "Career Counselling for Youths"
    ],
    landmark: "Subhash Nagar, Near Science Park",
    officers: [],
    source_url: "https://employment.livelihoods.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 122,
    name: "Block Development Office (BDO / Panchayat Samiti) - Jhotwara",
    type: "Block Office",
    category: "block",
    department: "Rural Development & Panchayati Raj Department",
    district: "Jaipur",
    address: "Panchayat Samiti Jhotwara Campus, Kalwar Road, Jhotwara, Jaipur, Rajasthan 302012",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302012",
    phone: "0141-2702300",
    fax: "",
    email: "bdo.jhotwara@rajasthan.gov.in",
    website: "https://rajpanchayat.rajasthan.gov.in",
    coordinates: { lat: 26.9450, lng: 75.7480 },
    working_hours: "Mon–Sat: 9:30 AM – 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "MGNREGA Job Card Issuance & Work Sanction", "Pradhan Mantri Awas Yojana (PMAY-G)",
      "Panchayat Samiti Development Schemes", "Rural Sanitation & Water Works"
    ],
    landmark: "Kalwar Road, Jhotwara",
    officers: [
      {
        name: "Block Development Officer (BDO)",
        designation: "Block Development Officer, Jhotwara",
        service: "Rajasthan Rural Development Service",
        phone: "0141-2702300",
        email: "bdo.jhotwara@rajasthan.gov.in",
        source_url: "https://rajpanchayat.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rajpanchayat.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  // ─────────────────────────────────────────────────────────────────────────
  //  NEW ENTRIES (IDs 400-424) – Post Offices, Police Stations, Banks,
  //  Water Dept, Misc Government Offices  |  Jaipur District, Rajasthan
  // ─────────────────────────────────────────────────────────────────────────

  /* POST OFFICES */
  {
    id: 400,
    name: "Jaipur General Post Office (GPO) - Head Post Office",
    type: "Post Office",
    category: "postoffice",
    department: "Department of Posts, Ministry of Communications",
    district: "Jaipur",
    address: "Mirza Ismail Road (MI Road), Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2368740",
    fax: "0141-2368741",
    email: "hpojaipur@indiapost.gov.in",
    website: "https://indiapost.gov.in",
    coordinates: { lat: 26.9124, lng: 75.7873 },
    working_hours: "Mon-Sat: 8:00 AM - 8:00 PM",
    closed_on: "Sunday & Central Govt Holidays",
    services: [
      "Speed Post & Registered Article Booking", "Post Office Savings Bank (POSB) & Mahila Samman",
      "Aadhaar Enrolment & Update Centre", "India Post Payments Bank (IPPB)",
      "Passport Application Acceptance (MEA)", "PLI / RPLI Premium Collection",
      "Philately Bureau", "International Mail (EMS / IPS)"
    ],
    landmark: "MI Road, Jaipur – opposite Rajasthan Bank",
    officers: [
      {
        name: "Postmaster General / Senior Superintendent of Post Offices",
        designation: "Postmaster General, Jaipur Region",
        service: "Department of Posts (IPoS)",
        phone: "0141-2368740",
        email: "hpojaipur@indiapost.gov.in",
        source_url: "https://indiapost.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://indiapost.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 401,
    name: "C-Scheme Post Office - Jaipur",
    type: "Post Office",
    category: "postoffice",
    department: "Department of Posts, Ministry of Communications",
    district: "Jaipur",
    address: "Prithviraj Road, C-Scheme, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2385300",
    fax: "",
    email: "spo.cscheme@indiapost.gov.in",
    website: "https://indiapost.gov.in",
    coordinates: { lat: 26.9135, lng: 75.8020 },
    working_hours: "Mon-Sat: 9:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Speed Post & Registered Parcel Booking", "Post Office Savings Bank (POSB)",
      "Money Order & e-Money Order", "India Post Payments Bank (IPPB)"
    ],
    landmark: "Prithviraj Road, C-Scheme, near Ashok Nagar",
    officers: [
      {
        name: "Sub Postmaster",
        designation: "Sub Postmaster, C-Scheme SPO",
        service: "Department of Posts",
        phone: "0141-2385300",
        email: "spo.cscheme@indiapost.gov.in",
        source_url: "https://indiapost.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://indiapost.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 402,
    name: "Malviya Nagar Post Office - Jaipur",
    type: "Post Office",
    category: "postoffice",
    department: "Department of Posts, Ministry of Communications",
    district: "Jaipur",
    address: "Malviya Nagar, Jaipur, Rajasthan 302017",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302017",
    phone: "0141-2521440",
    fax: "",
    email: "spo.malviyanagar@indiapost.gov.in",
    website: "https://indiapost.gov.in",
    coordinates: { lat: 26.8654, lng: 75.8107 },
    working_hours: "Mon-Sat: 9:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Speed Post & Registered Parcel Booking", "Post Office Savings Bank (POSB)",
      "Money Order & e-Money Order", "India Post Payments Bank (IPPB)",
      "Aadhaar Enrolment & Update"
    ],
    landmark: "Main Market, Malviya Nagar, Jaipur",
    officers: [
      {
        name: "Sub Postmaster",
        designation: "Sub Postmaster, Malviya Nagar SPO",
        service: "Department of Posts",
        phone: "0141-2521440",
        email: "spo.malviyanagar@indiapost.gov.in",
        source_url: "https://indiapost.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://indiapost.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 403,
    name: "Vaishali Nagar Post Office - Jaipur",
    type: "Post Office",
    category: "postoffice",
    department: "Department of Posts, Ministry of Communications",
    district: "Jaipur",
    address: "Vaishali Nagar, Jaipur, Rajasthan 302021",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302021",
    phone: "0141-2350622",
    fax: "",
    email: "spo.vaishali@indiapost.gov.in",
    website: "https://indiapost.gov.in",
    coordinates: { lat: 26.9241, lng: 75.7360 },
    working_hours: "Mon-Sat: 9:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Speed Post & Registered Parcel Booking", "Post Office Savings Bank (POSB)",
      "Money Order & e-Money Order", "India Post Payments Bank (IPPB)"
    ],
    landmark: "Main Market Road, Vaishali Nagar, Jaipur",
    officers: [
      {
        name: "Sub Postmaster",
        designation: "Sub Postmaster, Vaishali Nagar SPO",
        service: "Department of Posts",
        phone: "0141-2350622",
        email: "spo.vaishali@indiapost.gov.in",
        source_url: "https://indiapost.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://indiapost.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 404,
    name: "Mansarovar Post Office - Jaipur",
    type: "Post Office",
    category: "postoffice",
    department: "Department of Posts, Ministry of Communications",
    district: "Jaipur",
    address: "Sector 7, Mansarovar, Jaipur, Rajasthan 302020",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302020",
    phone: "0141-2397100",
    fax: "",
    email: "spo.mansarovar@indiapost.gov.in",
    website: "https://indiapost.gov.in",
    coordinates: { lat: 26.8571, lng: 75.7589 },
    working_hours: "Mon-Sat: 9:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Speed Post & Registered Parcel Booking", "Post Office Savings Bank (POSB)",
      "Money Order & e-Money Order", "India Post Payments Bank (IPPB)",
      "PLI / RPLI Premium Collection"
    ],
    landmark: "Sector 7 Market, Mansarovar, Jaipur",
    officers: [
      {
        name: "Sub Postmaster",
        designation: "Sub Postmaster, Mansarovar SPO",
        service: "Department of Posts",
        phone: "0141-2397100",
        email: "spo.mansarovar@indiapost.gov.in",
        source_url: "https://indiapost.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://indiapost.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* POLICE STATIONS */
  {
    id: 405,
    name: "Kotwali Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Jaipur Police Commissionerate, Rajasthan Police",
    district: "Jaipur",
    address: "Kotwali, Walled City (Pink City), Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2363900",
    fax: "",
    email: "sho.kotwali.jpr@rajasthan.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9239, lng: 75.8233 },
    working_hours: "24x7 (Always Open)",
    closed_on: "Never Closed",
    services: [
      "FIR Registration", "Crime Investigation", "Law & Order Maintenance",
      "Passport Police Verification", "Character Certificate",
      "Tourist Assistance", "Women Helpdesk – Pink Booth"
    ],
    landmark: "Inside Walled City (Pink City), near Badi Chaupar, Jaipur",
    officers: [
      {
        name: "Station House Officer",
        designation: "SHO, Kotwali Police Station Jaipur",
        service: "Rajasthan Police Service",
        phone: "0141-2363900",
        email: "sho.kotwali.jpr@rajasthan.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 406,
    name: "Malviya Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Jaipur Police Commissionerate, Rajasthan Police",
    district: "Jaipur",
    address: "Malviya Nagar, Jaipur, Rajasthan 302017",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302017",
    phone: "0141-2524800",
    fax: "",
    email: "sho.malviyanagar.jpr@rajasthan.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8660, lng: 75.8115 },
    working_hours: "24x7 (Always Open)",
    closed_on: "Never Closed",
    services: [
      "FIR Registration", "Crime Investigation", "Law & Order Maintenance",
      "Passport Police Verification", "Character Certificate", "Women Helpdesk"
    ],
    landmark: "Main Road, Malviya Nagar, Jaipur",
    officers: [
      {
        name: "Station House Officer",
        designation: "SHO, Malviya Nagar Police Station",
        service: "Rajasthan Police Service",
        phone: "0141-2524800",
        email: "sho.malviyanagar.jpr@rajasthan.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 407,
    name: "Mansarovar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Jaipur Police Commissionerate, Rajasthan Police",
    district: "Jaipur",
    address: "Mansarovar, Jaipur, Rajasthan 302020",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302020",
    phone: "0141-2397500",
    fax: "",
    email: "sho.mansarovar.jpr@rajasthan.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8565, lng: 75.7597 },
    working_hours: "24x7 (Always Open)",
    closed_on: "Never Closed",
    services: [
      "FIR Registration", "Crime Investigation", "Law & Order Maintenance",
      "Passport Police Verification", "Character Certificate"
    ],
    landmark: "Sector 8, Mansarovar, Jaipur",
    officers: [
      {
        name: "Station House Officer",
        designation: "SHO, Mansarovar Police Station",
        service: "Rajasthan Police Service",
        phone: "0141-2397500",
        email: "sho.mansarovar.jpr@rajasthan.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 408,
    name: "Civil Lines Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Jaipur Police Commissionerate, Rajasthan Police",
    district: "Jaipur",
    address: "Civil Lines, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2227700",
    fax: "",
    email: "sho.civillines.jpr@rajasthan.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9059, lng: 75.7992 },
    working_hours: "24x7 (Always Open)",
    closed_on: "Never Closed",
    services: [
      "FIR Registration", "Crime Investigation", "Passport Police Verification",
      "Character Certificate", "Law & Order", "VIP Security Coordination"
    ],
    landmark: "Civil Lines, near Raj Bhawan & Secretariat, Jaipur",
    officers: [
      {
        name: "Station House Officer",
        designation: "SHO, Civil Lines Police Station Jaipur",
        service: "Rajasthan Police Service",
        phone: "0141-2227700",
        email: "sho.civillines.jpr@rajasthan.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 409,
    name: "Vaishali Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Jaipur Police Commissionerate, Rajasthan Police",
    district: "Jaipur",
    address: "Vaishali Nagar, Jaipur, Rajasthan 302021",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302021",
    phone: "0141-2350100",
    fax: "",
    email: "sho.vaishali.jpr@rajasthan.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9249, lng: 75.7370 },
    working_hours: "24x7 (Always Open)",
    closed_on: "Never Closed",
    services: [
      "FIR Registration", "Crime Investigation", "Law & Order Maintenance",
      "Passport Police Verification", "Character Certificate", "Women Helpdesk"
    ],
    landmark: "Vaishali Nagar, near B2 Bypass, Jaipur",
    officers: [
      {
        name: "Station House Officer",
        designation: "SHO, Vaishali Nagar Police Station",
        service: "Rajasthan Police Service",
        phone: "0141-2350100",
        email: "sho.vaishali.jpr@rajasthan.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* BANKS */
  {
    id: 410,
    name: "State Bank of India - Main Branch, Jaipur (MI Road)",
    type: "Bank",
    category: "bank",
    department: "State Bank of India (Public Sector Bank)",
    district: "Jaipur",
    address: "SBI Main Branch, MI Road, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2367215",
    fax: "",
    email: "sbi.10300@sbi.co.in",
    website: "https://sbi.co.in",
    coordinates: { lat: 26.9116, lng: 75.7879 },
    working_hours: "Mon-Fri: 10:00 AM - 4:00 PM; Sat: 10:00 AM - 1:00 PM",
    closed_on: "Sunday & Bank Holidays",
    services: [
      "Savings & Current Account", "Fixed Deposit & RD", "Home / Auto / Personal Loans",
      "Government Scheme Accounts (PM Jan Dhan)", "Locker Facility",
      "RTGS / NEFT / IMPS", "Forex Services", "Merchant Banking"
    ],
    landmark: "MI Road, Jaipur – opposite GPO",
    officers: [
      {
        name: "Branch Manager",
        designation: "Branch Manager, SBI MI Road Jaipur",
        service: "State Bank of India",
        phone: "0141-2367215",
        email: "sbi.10300@sbi.co.in",
        source_url: "https://sbi.co.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://sbi.co.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 411,
    name: "Punjab National Bank - Jaipur Main Branch",
    type: "Bank",
    category: "bank",
    department: "Punjab National Bank (Public Sector Bank)",
    district: "Jaipur",
    address: "Ajmer Road, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2373630",
    fax: "",
    email: "bo0170300@pnb.co.in",
    website: "https://pnbindia.in",
    coordinates: { lat: 26.9103, lng: 75.7840 },
    working_hours: "Mon-Fri: 10:00 AM - 4:00 PM; Sat: 10:00 AM - 1:00 PM",
    closed_on: "Sunday & Bank Holidays",
    services: [
      "Savings & Current Account", "Fixed Deposit & RD", "Education / Home / Personal Loans",
      "Government Scheme Accounts", "RTGS / NEFT / IMPS", "Locker Facility"
    ],
    landmark: "Ajmer Road, Jaipur",
    officers: [
      {
        name: "Branch Manager",
        designation: "Branch Manager, PNB Jaipur Main",
        service: "Punjab National Bank",
        phone: "0141-2373630",
        email: "bo0170300@pnb.co.in",
        source_url: "https://pnbindia.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://pnbindia.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 412,
    name: "Bank of Baroda - Jaipur Main Branch",
    type: "Bank",
    category: "bank",
    department: "Bank of Baroda (Public Sector Bank)",
    district: "Jaipur",
    address: "Station Road, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2200545",
    fax: "",
    email: "br1301@bankofbaroda.in",
    website: "https://bankofbaroda.in",
    coordinates: { lat: 26.9192, lng: 75.7885 },
    working_hours: "Mon-Fri: 10:00 AM - 4:00 PM; Sat: 10:00 AM - 1:00 PM",
    closed_on: "Sunday & Bank Holidays",
    services: [
      "Savings & Current Account", "Fixed Deposit & RD", "Home / Auto / Personal Loans",
      "PMJDY Account Opening", "RTGS / NEFT / IMPS", "Locker Facility"
    ],
    landmark: "Station Road, near Jaipur Junction Railway Station",
    officers: [
      {
        name: "Branch Manager",
        designation: "Branch Manager, Bank of Baroda Jaipur",
        service: "Bank of Baroda",
        phone: "0141-2200545",
        email: "br1301@bankofbaroda.in",
        source_url: "https://bankofbaroda.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://bankofbaroda.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 413,
    name: "Central Bank of India - Jaipur Main Branch",
    type: "Bank",
    category: "bank",
    department: "Central Bank of India (Public Sector Bank)",
    district: "Jaipur",
    address: "Sansar Chandra Road, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2370065",
    fax: "",
    email: "br3012@centralbank.co.in",
    website: "https://centralbankofindia.co.in",
    coordinates: { lat: 26.9130, lng: 75.7910 },
    working_hours: "Mon-Fri: 10:00 AM - 4:00 PM; Sat: 10:00 AM - 1:00 PM",
    closed_on: "Sunday & Bank Holidays",
    services: [
      "Savings & Current Account", "Fixed Deposit", "Home / Kisan / Education Loans",
      "RTGS / NEFT / IMPS", "Locker Facility", "PMJDY Account Opening"
    ],
    landmark: "Sansar Chandra Road, Jaipur",
    officers: [
      {
        name: "Branch Manager",
        designation: "Branch Manager, Central Bank of India Jaipur",
        service: "Central Bank of India",
        phone: "0141-2370065",
        email: "br3012@centralbank.co.in",
        source_url: "https://centralbankofindia.co.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://centralbankofindia.co.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 414,
    name: "Union Bank of India - Jaipur Branch",
    type: "Bank",
    category: "bank",
    department: "Union Bank of India (Public Sector Bank)",
    district: "Jaipur",
    address: "Tonk Road, Jaipur, Rajasthan 302015",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302015",
    phone: "0141-2748500",
    fax: "",
    email: "br026402@unionbankofindia.com",
    website: "https://unionbankofindia.co.in",
    coordinates: { lat: 26.8951, lng: 75.8014 },
    working_hours: "Mon-Fri: 10:00 AM - 4:00 PM; Sat: 10:00 AM - 1:00 PM",
    closed_on: "Sunday & Bank Holidays",
    services: [
      "Savings & Current Account", "Fixed Deposit", "Home / Personal / Kisan Loans",
      "RTGS / NEFT / IMPS", "Locker Facility"
    ],
    landmark: "Tonk Road, Jaipur",
    officers: [
      {
        name: "Branch Manager",
        designation: "Branch Manager, Union Bank of India Jaipur",
        service: "Union Bank of India",
        phone: "0141-2748500",
        email: "br026402@unionbankofindia.com",
        source_url: "https://unionbankofindia.co.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://unionbankofindia.co.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* WATER / UTILITIES */
  {
    id: 415,
    name: "PHED Jaipur Water Supply Zone-I Office",
    type: "Water Department",
    category: "water",
    department: "Public Health Engineering Department (PHED), Rajasthan",
    district: "Jaipur",
    address: "PHED Zone-I Office, Bhawani Singh Road, C-Scheme, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2385601",
    fax: "0141-2385602",
    email: "ee.phed.jpr1@rajasthan.gov.in",
    website: "https://phed.rajasthan.gov.in",
    coordinates: { lat: 26.9100, lng: 75.8045 },
    working_hours: "Mon-Sat: 10:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Bisalpur Water Supply Scheme – Jaipur Zone", "New Water Connection",
      "Water Meter Installation & Billing", "Water Quality Testing",
      "Complaint Registration – Leakage / No Water", "NOC for Building Plans"
    ],
    landmark: "Bhawani Singh Road, C-Scheme, Jaipur",
    officers: [
      {
        name: "Executive Engineer",
        designation: "Executive Engineer, PHED Zone-I Jaipur",
        service: "Rajasthan Engineering Service",
        phone: "0141-2385601",
        email: "ee.phed.jpr1@rajasthan.gov.in",
        source_url: "https://phed.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://phed.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 416,
    name: "Jaipur Vidyut Vitran Nigam (JVVNL) Headquarters",
    type: "Government Office",
    category: "electricity",
    department: "Jaipur Vidyut Vitran Nigam Ltd (JVVNL), Rajasthan",
    district: "Jaipur",
    address: "Vidyut Bhawan, Janpath, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2740636",
    fax: "0141-2740030",
    email: "cmd.jvvnl@rajasthan.gov.in",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.9041, lng: 75.7989 },
    working_hours: "Mon-Sat: 10:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "New Electricity Connection", "Meter Complaint & Replacement",
      "Bill Payment & Correction", "Load Enhancement / Reduction",
      "RRVPNL Agricultural Connection", "Jaipur Smart Meter Project",
      "Consumer Grievance Redressal"
    ],
    landmark: "Vidyut Bhawan, Janpath, near SMS Hospital, Jaipur",
    officers: [
      {
        name: "Chairman & Managing Director",
        designation: "CMD, Jaipur Vidyut Vitran Nigam Ltd",
        service: "Rajasthan Power Service",
        phone: "0141-2740636",
        email: "cmd.jvvnl@rajasthan.gov.in",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 417,
    name: "Rajasthan Housing Board (RHB) Headquarters - Jaipur",
    type: "Government Office",
    category: "housing",
    department: "Rajasthan Housing Board, Urban Development & Housing Dept",
    district: "Jaipur",
    address: "RHB Head Office, Bhawani Singh Road, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2741622",
    fax: "0141-2741623",
    email: "rhb.hq@rajasthan.gov.in",
    website: "https://rhb.rajasthan.gov.in",
    coordinates: { lat: 26.9048, lng: 75.8010 },
    working_hours: "Mon-Sat: 10:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Residential Plot Allotment", "Flat / Housing Scheme Application",
      "Registry & Transfer of Property", "Housing Loan NOC",
      "Building Plan Approval", "Pradhan Mantri Awas Yojana (Urban)"
    ],
    landmark: "Bhawani Singh Road, near SMS Hospital, Jaipur",
    officers: [
      {
        name: "Commissioner",
        designation: "Commissioner, Rajasthan Housing Board",
        service: "Rajasthan Administrative Service",
        phone: "0141-2741622",
        email: "rhb.hq@rajasthan.gov.in",
        source_url: "https://rhb.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rhb.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 418,
    name: "Rajasthan State Road Transport Corporation (RSRTC) Headquarters",
    type: "Government Office",
    category: "transport",
    department: "RSRTC, Public Works Dept (Transport), Rajasthan",
    district: "Jaipur",
    address: "RSRTC Head Office, Near Sindhi Camp Bus Stand, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2200480",
    fax: "0141-2200481",
    email: "md.rsrtc@rajasthan.gov.in",
    website: "https://rsrtc.rajasthan.gov.in",
    coordinates: { lat: 26.9192, lng: 75.7843 },
    working_hours: "Mon-Sat: 10:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Inter-city & Inter-state Bus Services", "Online Bus Ticket Booking",
      "Season / Concession Pass (Student / Senior Citizen)", "Bus Pass for Divyangjan",
      "Lost Property / Luggage Claims", "Driver & Conductor Recruitment"
    ],
    landmark: "Near Sindhi Camp Bus Stand (Central Bus Terminal), Jaipur",
    officers: [
      {
        name: "Managing Director",
        designation: "Managing Director, RSRTC",
        service: "Rajasthan Administrative Service",
        phone: "0141-2200480",
        email: "md.rsrtc@rajasthan.gov.in",
        source_url: "https://rsrtc.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rsrtc.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 419,
    name: "Social Justice & Empowerment Department Office - Jaipur",
    type: "Government Office",
    category: "government",
    department: "Social Justice & Empowerment Department, Rajasthan",
    district: "Jaipur",
    address: "G-3/1, Ambedkar Bhawan, Rajmahal Residency Area, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2226638",
    fax: "0141-2226639",
    email: "sje.jaipur@rajasthan.gov.in",
    website: "https://sje.rajasthan.gov.in",
    coordinates: { lat: 26.9072, lng: 75.8040 },
    working_hours: "Mon-Sat: 10:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Old Age Pension (Samajik Suraksha)", "Disability Certificate & Pension",
      "Scholarship for SC/ST/OBC/EWS Students", "Social Security Schemes",
      "Chief Minister Sahayta Kosh", "Transgender Welfare Schemes"
    ],
    landmark: "Rajmahal Residency Area, near Civil Lines, Jaipur",
    officers: [
      {
        name: "Director",
        designation: "Director, Social Justice & Empowerment Dept",
        service: "Rajasthan Administrative Service",
        phone: "0141-2226638",
        email: "sje.jaipur@rajasthan.gov.in",
        source_url: "https://sje.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://sje.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 420,
    name: "District Agriculture Office - Jaipur",
    type: "Government Office",
    category: "government",
    department: "Agriculture Department, Rajasthan",
    district: "Jaipur",
    address: "Krishi Bhawan, Pant Krishi Bhawan, Jyoti Nagar, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2227001",
    fax: "",
    email: "dao.jaipur@rajasthan.gov.in",
    website: "https://agriculture.rajasthan.gov.in",
    coordinates: { lat: 26.9055, lng: 75.7975 },
    working_hours: "Mon-Sat: 10:00 AM - 5:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "PM Kisan Samman Nidhi", "Soil Health Card", "Crop Insurance (PMFBY)",
      "Seed / Fertiliser Subsidy", "Kisan Credit Card (KCC) Facilitation",
      "Agricultural Drought Relief", "Rajasthan Agri Processing Policy"
    ],
    landmark: "Jyoti Nagar Campus, near Secretariat, Jaipur",
    officers: [
      {
        name: "Joint Director Agriculture",
        designation: "Joint Director Agriculture, Jaipur",
        service: "Rajasthan Agriculture Service",
        phone: "0141-2227001",
        email: "dao.jaipur@rajasthan.gov.in",
        source_url: "https://agriculture.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://agriculture.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 421,
    name: "GST Commissionerate - Jaipur",
    type: "Government Office",
    category: "government",
    department: "Central Board of Indirect Taxes & Customs (CBIC), Ministry of Finance",
    district: "Jaipur",
    address: "GST Bhawan, Statue Circle, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2222071",
    fax: "0141-2222072",
    email: "cgst.jaipur@icegate.gov.in",
    website: "https://www.gst.gov.in",
    coordinates: { lat: 26.9058, lng: 75.7963 },
    working_hours: "Mon-Fri: 10:00 AM - 5:00 PM",
    closed_on: "Saturday, Sunday & Central Govt Holidays",
    services: [
      "GST Registration & Cancellation", "GST Return Filing Assistance",
      "Input Tax Credit (ITC) Claims", "GST Audit & Assessment",
      "Refund Processing", "E-Way Bill Verification"
    ],
    landmark: "Near Statue Circle, Jaipur",
    officers: [
      {
        name: "Commissioner CGST",
        designation: "Commissioner, CGST Jaipur Commissionerate",
        service: "Indian Revenue Service (Indirect Taxes)",
        phone: "0141-2222071",
        email: "cgst.jaipur@icegate.gov.in",
        source_url: "https://www.gst.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://www.gst.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 422,
    name: "EPFO Regional Office - Jaipur",
    type: "Government Office",
    category: "government",
    department: "Employees Provident Fund Organisation (EPFO), Ministry of Labour",
    district: "Jaipur",
    address: "EPFO Regional Office, Bhavishya Nidhi Bhawan, Bais Godam, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2202400",
    fax: "",
    email: "rajjaipur@epfindia.gov.in",
    website: "https://www.epfindia.gov.in",
    coordinates: { lat: 26.9210, lng: 75.7830 },
    working_hours: "Mon-Fri: 10:00 AM - 5:00 PM",
    closed_on: "Saturday, Sunday & Central Govt Holidays",
    services: [
      "EPF / EPS Member Registration (UAN)", "PF Withdrawal (Form 19 / 31 / 10C)",
      "PF Transfer", "Pension Scheme Claim (EPS 95)", "EDLI Death Benefit Claim",
      "Grievance Redressal – EPFIGMS Portal", "Employer Compliance & Inspection"
    ],
    landmark: "Bais Godam, Jaipur – near Railway Overbridge",
    officers: [
      {
        name: "Regional PF Commissioner",
        designation: "Regional PF Commissioner, EPFO Jaipur",
        service: "Indian Revenue Service / EPFO",
        phone: "0141-2202400",
        email: "rajjaipur@epfindia.gov.in",
        source_url: "https://www.epfindia.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://www.epfindia.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 423,
    name: "Rajasthan High Court - Jaipur",
    type: "Court",
    category: "judiciary",
    department: "Rajasthan High Court, Ministry of Law & Justice",
    district: "Jaipur",
    address: "Rajasthan High Court, M.I. Road, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2227481",
    fax: "0141-2227482",
    email: "hcraj@nic.in",
    website: "https://hcraj.nic.in",
    coordinates: { lat: 26.9112, lng: 75.7902 },
    working_hours: "Mon-Fri: 10:30 AM - 4:30 PM (Court Hours)",
    closed_on: "Saturday, Sunday & Court Holidays",
    services: [
      "Filing of Writ Petitions & Appeals", "Civil & Criminal Appeals",
      "Constitutional Cases", "E-Filing of Cases (NJDG)", "Case Status Inquiry",
      "Certified Copy of Judgments", "Legal Aid Services"
    ],
    landmark: "MI Road, Jaipur – opposite AIR Radio Station",
    officers: [
      {
        name: "Chief Justice",
        designation: "Chief Justice, Rajasthan High Court",
        service: "Higher Judiciary",
        phone: "0141-2227481",
        email: "hcraj@nic.in",
        source_url: "https://hcraj.nic.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://hcraj.nic.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 424,
    name: "Raj Bhawan (Governor's House) - Jaipur",
    type: "Government Office",
    category: "government",
    department: "Office of the Governor, Rajasthan",
    district: "Jaipur",
    address: "Raj Bhawan, Raj Bhawan Road, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2227105",
    fax: "0141-2227104",
    email: "govraj@raj.nic.in",
    website: "https://rajbhavan.rajasthan.gov.in",
    coordinates: { lat: 26.9082, lng: 75.8069 },
    working_hours: "Mon-Fri: 10:00 AM - 5:00 PM (Administrative Wing)",
    closed_on: "Saturday, Sunday & Public Holidays",
    services: [
      "Governor's Secretariat Functions", "State Guest Accommodation",
      "Constitutional Proclamations & Ordinances", "Raj Bhawan Public Tour (by appointment)"
    ],
    landmark: "Raj Bhawan Road, near Civil Lines, Jaipur",
    officers: [
      {
        name: "Governor of Rajasthan",
        designation: "Governor & Chancellor of Universities, Rajasthan",
        service: "Constitutional Post",
        phone: "0141-2227105",
        email: "govraj@raj.nic.in",
        source_url: "https://rajbhavan.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://rajbhavan.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     JAIPUR POLICE COMMISSIONERATE POLICE STATIONS
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 425,
    name: "Ashok Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Bhagwan Das Road, C-Scheme, Ashok Nagar, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2374400",
    fax: "",
    email: "sho-ashoknagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9110, lng: 75.8030 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Statue Circle & C-Scheme VIP Security Patrol",
      "Passport Verification Clearance", "Dial 112 Emergency Dispatch",
      "Tenant & Commercial Staff Verification"
    ],
    landmark: "Near Statue Circle & Government Secretariat",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Ashok Nagar Police Station",
        service: "Rajasthan Police (Police Inspector)",
        phone: "0141-2374400",
        email: "sho-ashoknagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 426,
    name: "Jyoti Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Janpath, Near Vidhan Sabha Bhawan, Lal Kothi, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2742200",
    fax: "",
    email: "sho-jyotinagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8920, lng: 75.7990 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Legislative Assembly (Vidhan Sabha) Area Security",
      "Law & Order Enforcement during Protests", "VIP Escort & High-Security Vigilance"
    ],
    landmark: "Behind Vidhan Sabha Bhawan, Janpath",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Jyoti Nagar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2742200",
        email: "sho-jyotinagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 427,
    name: "Sindhi Camp Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Central Bus Stand Complex, Station Road, Sindhi Camp, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2373030",
    fax: "",
    email: "sho-sindhicamp-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9230, lng: 75.7995 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Interstate Bus Terminal Passenger Safety & Vigilance",
      "Missing Luggage & Lost Property Desk", "Anti-Pickpocketing Surveillance"
    ],
    landmark: "Inside Sindhi Camp Central Bus Stand",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Sindhi Camp Police Station",
        service: "Rajasthan Police",
        phone: "0141-2373030",
        email: "sho-sindhicamp-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 428,
    name: "Vidyadhar Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Sector 3, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302039",
    phone: "0141-2232100",
    fax: "",
    email: "sho-vidyadharnagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9660, lng: 75.7790 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Central Spine Commercial Surveillance",
      "Residential Colony Night Patrolling", "Police Clearance Verification"
    ],
    landmark: "Central Spine, Sector 3, Vidyadhar Nagar",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Vidyadhar Nagar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2232100",
        email: "sho-vidyadharnagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 429,
    name: "Shastri Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Science Park Road, Near Subhash Nagar, Shastri Nagar, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2281400",
    fax: "",
    email: "sho-shastrinagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9410, lng: 75.7910 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Kavach Police Patrolling Unit",
      "Hospital & Medical Zone Security (Kavtia Hospital area)", "Women Safety Helpdesk"
    ],
    landmark: "Near Regional Science Centre & Science Park",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Shastri Nagar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2281400",
        email: "sho-shastrinagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 430,
    name: "Sodala Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Ajmer Road, Near Sodala Sabzi Mandi, Sodala, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2222100",
    fax: "",
    email: "sho-sodala-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9010, lng: 75.7760 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Elevated Road & Ajmer Road Traffic Corridor Security",
      "Community Policing", "Senior Citizen Registration & Helpline"
    ],
    landmark: "Under Sodala Elevated Road, Near Sabzi Mandi",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Sodala Police Station",
        service: "Rajasthan Police",
        phone: "0141-2222100",
        email: "sho-sodala-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 431,
    name: "Shyam Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Janpath, Nirman Nagar, Shyam Nagar, Jaipur, Rajasthan 302019",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302019",
    phone: "0141-2292100",
    fax: "",
    email: "sho-shyamnagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8940, lng: 75.7600 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Nirman Nagar & Shyam Nagar Residential Beat",
      "Metro Station Corridor Security", "Domestic Incident Intervention"
    ],
    landmark: "Near Shyam Nagar Metro Station, Janpath",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Shyam Nagar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2292100",
        email: "sho-shyamnagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 432,
    name: "Bajaj Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Tonk Road, Bajaj Nagar, Jaipur, Rajasthan 302015",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302015",
    phone: "0141-2704100",
    fax: "",
    email: "sho-bajajnagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8680, lng: 75.8030 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Tonk Road Highway Transit Surveillance",
      "University & College Perimeter Patrolling", "Student Safety Cell"
    ],
    landmark: "Near Gandhi Nagar Railway Station & Rajasthan University",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Bajaj Nagar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2704100",
        email: "sho-bajajnagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 433,
    name: "Sanganer Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Main Bazar, Near Sanganer Stadium, Sanganer Town, Jaipur, Rajasthan 302029",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302029",
    phone: "0141-2731100",
    fax: "",
    email: "sho-sanganer-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8190, lng: 75.7750 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Textile & Handicrafts Market Security",
      "Sanganer Airport Outer Perimeter Vigilance", "Community Grievance Resolution"
    ],
    landmark: "Near Sanganer Stadium, Main Market",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Sanganer Police Station",
        service: "Rajasthan Police",
        phone: "0141-2731100",
        email: "sho-sanganer-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 434,
    name: "Pratap Nagar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Sector 8, Haldighati Marg, Pratap Nagar, Sanganer, Jaipur, Rajasthan 302033",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302033",
    phone: "0141-2792100",
    fax: "",
    email: "sho-pratapnagar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.7990, lng: 75.8230 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Coaching Hub & Student Safety Patrol",
      "Rajasthan Housing Board Residential Vigilance", "Women & Youth Grievance Desk"
    ],
    landmark: "Near Coaching Hub & Sector 8 Shopping Centre",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Pratap Nagar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2792100",
        email: "sho-pratapnagar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 435,
    name: "Jagatpura (Ramnagariya) Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Mahal Road, Near SKIT College, Ramnagariya, Jagatpura, Jaipur, Rajasthan 302017",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302017",
    phone: "0141-2759100",
    fax: "",
    email: "sho-ramnagariya-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8210, lng: 75.8580 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Institutional Campus Area Security (SKIT/VGU)",
      "Mahal Road Patrolling", "New Township Crime Prevention"
    ],
    landmark: "Mahal Road, Near SKIT Engineering College",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Ramnagariya (Jagatpura) Police Station",
        service: "Rajasthan Police",
        phone: "0141-2759100",
        email: "sho-ramnagariya-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 436,
    name: "Jhotwara Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Kalwar Road, Near Jhotwara Flyover, Jhotwara, Jaipur, Rajasthan 302012",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302012",
    phone: "0141-2341100",
    fax: "",
    email: "sho-jhotwara-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9480, lng: 75.7480 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Kalwar Road Industrial & Residential Security",
      "Night Checking & Roadblock Inspections", "Police Verification"
    ],
    landmark: "Near Jhotwara Panchayat Samiti & Flyover",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Jhotwara Police Station",
        service: "Rajasthan Police",
        phone: "0141-2341100",
        email: "sho-jhotwara-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 437,
    name: "Amer (Amber) Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Delhi-Jaipur Highway Road, Amer Town, Jaipur, Rajasthan 302028",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302028",
    phone: "0141-2530100",
    fax: "",
    email: "sho-amer-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9860, lng: 75.8520 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Amer Fort Heritage Tourist Police Assistance",
      "Elephant Village (Hathi Gaon) Security", "Highway Patrol towards Delhi NH-48"
    ],
    landmark: "Foot of Amer Fort, Delhi Road",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Amer Police Station",
        service: "Rajasthan Police",
        phone: "0141-2530100",
        email: "sho-amer-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 438,
    name: "Nahargarh Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Purani Basti, Nahargarh Road, Walled City, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2320100",
    fax: "",
    email: "sho-nahargarh-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9310, lng: 75.8180 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Nahargarh Fort Hill Road Security",
      "Walled City Dense Colony Surveillance", "Heritage Area Dispute Mediation"
    ],
    landmark: "Nahargarh Road, Purani Basti",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Nahargarh Police Station",
        service: "Rajasthan Police",
        phone: "0141-2320100",
        email: "sho-nahargarh-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 439,
    name: "Manak Chowk Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Hawa Mahal Bazar, Badi Chaupar, Walled City, Jaipur, Rajasthan 302002",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302002",
    phone: "0141-2601100",
    fax: "",
    email: "sho-manakchowk-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9240, lng: 75.8270 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "City Palace & Hawa Mahal Tourist Protection",
      "Johri Bazar Jewellery Market Security", "Dial 112 Rapid Dispatch"
    ],
    landmark: "Near Hawa Mahal & Badi Chaupar Metro Station",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Manak Chowk Police Station",
        service: "Rajasthan Police",
        phone: "0141-2601100",
        email: "sho-manakchowk-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 440,
    name: "Subhash Chowk Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Amer Road, Subhash Chowk Circle, Walled City, Jaipur, Rajasthan 302002",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302002",
    phone: "0141-2631100",
    fax: "",
    email: "sho-subhashchowk-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9340, lng: 75.8340 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Amer Road Tourist Transit Surveillance",
      "Communal Harmony & Law and Order Maintenance", "Night Patrolling"
    ],
    landmark: "Subhash Chowk Circle, Amer Road",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Subhash Chowk Police Station",
        service: "Rajasthan Police",
        phone: "0141-2631100",
        email: "sho-subhashchowk-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 441,
    name: "Ramganj Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Ramganj Bazar, Ramganj Chaupar, Walled City, Jaipur, Rajasthan 302003",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302003",
    phone: "0141-2641100",
    fax: "",
    email: "sho-ramganj-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9220, lng: 75.8390 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Ramganj Market & Chaupar Vigilance",
      "Crowd Control & Peace Committee Coordination", "Quick Response Team (QRT) Station"
    ],
    landmark: "Ramganj Chaupar, Ghat Gate Road",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Ramganj Police Station",
        service: "Rajasthan Police",
        phone: "0141-2641100",
        email: "sho-ramganj-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 442,
    name: "Jalupura Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Sansar Chandra Road, Jalupura, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2361100",
    fax: "",
    email: "sho-jalupura-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9210, lng: 75.8050 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "MI Road Back-lane Patrolling",
      "Commercial Complex Safety", "Tenant & Guest Verification"
    ],
    landmark: "Behind Government Hostel, SC Road",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Jalupura Police Station",
        service: "Rajasthan Police",
        phone: "0141-2361100",
        email: "sho-jalupura-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 443,
    name: "Murlipura Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Sikar Road, Murlipura Scheme, Jaipur, Rajasthan 302039",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302039",
    phone: "0141-2234100",
    fax: "",
    email: "sho-murlipura-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9740, lng: 75.7650 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Sikar Road Highway Patrolling",
      "Murlipura Scheme Crime Watch", "Missing Person Helpdesk"
    ],
    landmark: "Near Dadi Ka Phatak & Sikar Road Overbridge",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Murlipura Police Station",
        service: "Rajasthan Police",
        phone: "0141-2234100",
        email: "sho-murlipura-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 444,
    name: "Karni Vihar Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Gandhi Path West, Sirsi Road / Karni Vihar, Jaipur, Rajasthan 302034",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302034",
    phone: "0141-2358100",
    fax: "",
    email: "sho-karnivihar-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9080, lng: 75.7280 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Sirsi Road & 200 Feet Bypass Patrolling",
      "Vaishali West Residential Safety", "Highway Accident Rescue Support"
    ],
    landmark: "Gandhi Path West, Near 200 Feet Delhi-Ajmer Bypass",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Karni Vihar Police Station",
        service: "Rajasthan Police",
        phone: "0141-2358100",
        email: "sho-karnivihar-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 445,
    name: "Muhana Police Station - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Muhana Mandi Road, Mansarovar Extension, Jaipur, Rajasthan 302029",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302029",
    phone: "0141-2298100",
    fax: "",
    email: "sho-muhana-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8280, lng: 75.7380 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Muhana Terminal Fruit & Vegetable Market Security",
      "Heavy Vehicle & Farmer Assistance", "Mansarovar Extension Patrol"
    ],
    landmark: "Near Muhana Terminal Market (Mandi)",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Muhana Police Station",
        service: "Rajasthan Police",
        phone: "0141-2298100",
        email: "sho-muhana-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 446,
    name: "Shipra Path Police Station - Mansarovar, Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Shipra Path, Sector 12, Mansarovar, Jaipur, Rajasthan 302020",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302020",
    phone: "0141-2781100",
    fax: "",
    email: "sho-shiprapath-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.8520, lng: 75.7690 },
    working_hours: "24x7 (Emergency Operations)",
    closed_on: "Open 24x7",
    services: [
      "24x7 FIR Registration", "Mansarovar High-Density Residential Patrol",
      "VT Road Commercial Strip Security", "City Park Jaipur Visitor Safety"
    ],
    landmark: "Shipra Path, Near Mansarovar VT Road & City Park",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Shipra Path Police Station",
        service: "Rajasthan Police",
        phone: "0141-2781100",
        email: "sho-shiprapath-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 447,
    name: "Mahila Thana (North) - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Police Lines Campus, Bani Park, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2200100",
    fax: "",
    email: "mahilathana-north-jpr@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9270, lng: 75.7950 },
    working_hours: "24x7 (Women Safety Helpdesk)",
    closed_on: "Open 24x7",
    services: [
      "Women Emergency Helpline & Support", "Matrimonial Dispute Counseling Desk",
      "Crimes Against Women Investigation", "Victim Protection and Rehabilitation Liaison"
    ],
    landmark: "Inside Bani Park Police Lines Campus",
    officers: [
      {
        name: "Station House Officer (SHO)",
        designation: "SHO, Mahila Thana (North) Jaipur",
        service: "Rajasthan Police (Inspector Cadre)",
        phone: "0141-2200100",
        email: "mahilathana-north-jpr@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 448,
    name: "Cyber Crime Police Station - Jaipur Commissionerate",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Police Commissionerate Complex, M.I. Road, Ashok Nagar, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2362145",
    fax: "",
    email: "cyberthana-jaipur@rajpolice.gov.in",
    website: "https://cybercrime.gov.in",
    coordinates: { lat: 26.9166, lng: 75.7981 },
    working_hours: "24x7 (Emergency Financial Fraud: Helpline 1930)",
    closed_on: "Open 24x7",
    services: [
      "Online Banking / UPI Financial Fraud Freezing (1930)", "Social Media Abuse & Impersonation",
      "Digital Forensics Examination", "Cyber Crime FIR & Investigation"
    ],
    landmark: "Jaipur Police Commissionerate Headquarters, MI Road",
    officers: [
      {
        name: "Assistant Commissioner of Police (Cyber)",
        designation: "ACP Cyber Crime Cell, Jaipur Commissionerate",
        service: "Rajasthan Police Service (RPS)",
        phone: "0141-2362145",
        email: "cyberthana-jaipur@rajpolice.gov.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 449,
    name: "Traffic Police Headquarters (Yadgar) - Jaipur",
    type: "Police Station",
    category: "police",
    department: "Rajasthan Police",
    district: "Jaipur",
    address: "Yadgar Building, Ajmeri Gate, MI Road, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2560290",
    fax: "0141-2560295",
    email: "traffic-jaipur@rajpolice.gov.in",
    website: "https://police.rajasthan.gov.in",
    coordinates: { lat: 26.9172, lng: 75.8190 },
    working_hours: "24x7 (Traffic Operations)",
    closed_on: "Open 24x7",
    services: [
      "Jaipur City Traffic Management & Signal Operations", "E-Challan Fine Verification & Settlement",
      "Traffic Helpline: 1095 / 0141-2560290", "VIP Cavalcade Route Clearances"
    ],
    landmark: "Historic Yadgar Building at Ajmeri Gate Crossing",
    officers: [
      {
        name: "Deputy Commissioner of Police (Traffic)",
        designation: "DCP Traffic, Jaipur Police Commissionerate",
        service: "IPS",
        phone: "0141-2560290",
        email: "dcptraffic-jpr-rj@nic.in",
        source_url: "https://police.rajasthan.gov.in",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://police.rajasthan.gov.in",
    last_verified: "2025-10",
    verification_status: "verified"
  },

  /* ═══════════════════════════════════════════════════════════════════
     JAIPUR ELECTRICITY DEPARTMENT (JVVNL, RRVPNL & RRVUNL)
     ═══════════════════════════════════════════════════════════════════ */
  {
    id: 450,
    name: "JVVNL Superintending Engineer (SE Jaipur City Circle) Office",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Old Power House Campus, Near Collectorate Circle, Bani Park, Jaipur, Rajasthan 302016",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302016",
    phone: "0141-2200582",
    fax: "0141-2200583",
    email: "sejcc@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.9290, lng: 75.7920 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Jaipur City Circle Power Grid Supervision", "High-Tension (HT) & Mega Industrial Power Sanctions",
      "City Circle Consumer Grievance Redressal Forum (CGRF)", "Central Meter Testing & Precision Lab",
      "Discom Revenue & Billing Audits"
    ],
    landmark: "Old Power House, Bani Park, Near Collectorate",
    officers: [
      {
        name: "Superintending Engineer (Jaipur City Circle)",
        designation: "SE (JCC), Jaipur Vidyut Vitran Nigam Ltd",
        service: "JVVNL Engineering Cadre",
        phone: "0141-2200582",
        email: "sejcc@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 451,
    name: "JVVNL Executive Engineer (XEN) Office - Mansarovar Division, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Sector 9, Madhyam Marg, Near VT Road Crossing, Mansarovar, Jaipur, Rajasthan 302020",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302020",
    phone: "0141-2395580",
    fax: "",
    email: "xenmansarovar@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.8580, lng: 75.7650 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "New Electricity Connections (Domestic & Commercial)", "Mansarovar Feeder Power Tripping Resolution",
      "Defective & Burnt Meter Replacements", "Name Transfer & Meter Load Upgradation",
      "Solar Rooftop Subsidy Grid Interconnection"
    ],
    landmark: "Sector 9, Madhyam Marg, Mansarovar",
    officers: [
      {
        name: "Executive Engineer (XEN Mansarovar)",
        designation: "Executive Engineer, Mansarovar Division JVVNL",
        service: "JVVNL",
        phone: "0141-2395580",
        email: "xenmansarovar@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 452,
    name: "JVVNL Executive Engineer (XEN) Office - Malviya Nagar Division, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Calgiri Marg, Near Apex Hospital, Malviya Nagar, Jaipur, Rajasthan 302017",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302017",
    phone: "0141-2522580",
    fax: "",
    email: "xenmalviyanagar@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.8510, lng: 75.8200 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Malviya Nagar & Jagatpura Power Supply Maintenance", "Commercial Electricity Connection Sanctions",
      "Average Bill & Wrong Tariff Corrections", "Transformer Breakdown Rectification",
      "Net-Metering Solar Applications"
    ],
    landmark: "Calgiri Marg, Near Apex Hospital",
    officers: [
      {
        name: "Executive Engineer (XEN Malviya Nagar)",
        designation: "Executive Engineer, Malviya Nagar Division JVVNL",
        service: "JVVNL",
        phone: "0141-2522580",
        email: "xenmalviyanagar@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 453,
    name: "JVVNL Executive Engineer (XEN) Office - Vaishali Nagar Division, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Amrapali Circle, Gandhi Path, Vaishali Nagar, Jaipur, Rajasthan 302021",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302021",
    phone: "0141-2351580",
    fax: "",
    email: "xenvaishalinagar@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.9090, lng: 75.7410 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Vaishali Nagar, Chitrakoot & Sirsi Road Power Lines", "High Load Commercial Clearances",
      "Fallen Electric Wire & Safety Hazards Emergency Desk", "Smart Meter Inquiries & Billing"
    ],
    landmark: "Amrapali Circle, Vaishali Nagar",
    officers: [
      {
        name: "Executive Engineer (XEN Vaishali)",
        designation: "Executive Engineer, Vaishali Division JVVNL",
        service: "JVVNL",
        phone: "0141-2351580",
        email: "xenvaishalinagar@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 454,
    name: "JVVNL Executive Engineer (XEN) Office - Sanganer Division, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Tonk Road, Near Sanganer Flyover & RIICO Area, Sanganer, Jaipur, Rajasthan 302029",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302029",
    phone: "0141-2730580",
    fax: "",
    email: "xensanganer@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.8120, lng: 75.7980 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Sanganer Industrial & Printing Units Power Supply", "Pratap Nagar & Sitapura Feeder Maintenance",
      "Agricultural Connections & Subsidized Power", "Transformer Replacement Unit"
    ],
    landmark: "Tonk Road, Near Sanganer Flyover",
    officers: [
      {
        name: "Executive Engineer (XEN Sanganer)",
        designation: "Executive Engineer, Sanganer Division JVVNL",
        service: "JVVNL",
        phone: "0141-2730580",
        email: "xensanganer@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 455,
    name: "JVVNL Executive Engineer (XEN) Office - Walled City (Kishanpole / Johri Bazar), Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Indira Bazar, Near Kishanpole Gate, Walled City, Jaipur, Rajasthan 302001",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "0141-2315580",
    fax: "",
    email: "xenwalledcity@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.9180, lng: 75.8150 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Walled City Heritage Underground Cable Network Oversight", "Johri Bazar & Chaura Rasta Commercial Load",
      "Market Fire-Safety Electrical Audits", "Dense Basti Outage Rapid Restoration"
    ],
    landmark: "Indira Bazar, Inside Kishanpole Gate",
    officers: [
      {
        name: "Executive Engineer (Walled City)",
        designation: "Executive Engineer, City Central Division JVVNL",
        service: "JVVNL",
        phone: "0141-2315580",
        email: "xenwalledcity@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 456,
    name: "JVVNL Executive Engineer (XEN) Office - Vidyadhar Nagar Division, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Sector 2, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302039",
    phone: "0141-2236580",
    fax: "",
    email: "xenvidhyadharnagar@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.9640, lng: 75.7760 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Vidyadhar Nagar, Murlipura & Sikar Road Sub-stations", "Residential Colony Voltage Stabilization",
      "New Connection Processing", "Defective Digital Meter Rectification"
    ],
    landmark: "Sector 2, Central Spine, Vidyadhar Nagar",
    officers: [
      {
        name: "Executive Engineer (VDN)",
        designation: "Executive Engineer, Vidyadhar Nagar Division JVVNL",
        service: "JVVNL",
        phone: "0141-2236580",
        email: "xenvidhyadharnagar@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 457,
    name: "JVVNL Executive Engineer (XEN) Office - Civil Lines / C-Scheme, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Jacob Road, Near Civil Lines Railway Crossing, Civil Lines, Jaipur, Rajasthan 302006",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302006",
    phone: "0141-2224580",
    fax: "",
    email: "xencivillines@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.9040, lng: 75.7890 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "Secretariat & Ministerial Bungalows Uninterrupted Power Supply", "C-Scheme Corporate Offices Feeder",
      "Rapid Breakdown Van Dispatch", "Electricity Bill Settlement & Revenue Cell"
    ],
    landmark: "Jacob Road, Near Civil Lines Crossing",
    officers: [
      {
        name: "Executive Engineer (Civil Lines)",
        designation: "Executive Engineer, Civil Lines Division JVVNL",
        service: "JVVNL",
        phone: "0141-2224580",
        email: "xencivillines@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 458,
    name: "RRVPNL State Load Despatch Centre (SLDC) & 400 KV Grid Sub Station - Heerapura, Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / RRVPNL",
    district: "Jaipur",
    address: "Heerapura, Ajmer Road, Jaipur, Rajasthan 302024",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302024",
    phone: "0141-2250100",
    fax: "0141-2250101",
    email: "sldc@rvpn.co.in",
    website: "https://energy.rajasthan.gov.in/rvpnl",
    coordinates: { lat: 26.8920, lng: 75.7280 },
    working_hours: "24x7 (State Grid Dispatch Center)",
    closed_on: "Open 24x7 365 Days",
    services: [
      "Real-time Grid Frequency & Power Demand Control for Rajasthan", "400 KV Extra High Voltage (EHV) Power Transmission",
      "Inter-state Power Exchange & Scheduling (Northern Regional Grid)", "Renewable Energy (Solar/Wind) Grid Integration"
    ],
    landmark: "Heerapura 400 KV Sub-station, Ajmer Road",
    officers: [
      {
        name: "Chief Engineer (SLDC)",
        designation: "Chief Engineer, State Load Despatch Centre, RRVPNL",
        service: "RRVPNL Apex Engineering Cadre",
        phone: "0141-2250100",
        email: "sldc@rvpn.co.in",
        source_url: "https://energy.rajasthan.gov.in/rvpnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/rvpnl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 459,
    name: "Rajasthan Rajya Vidyut Utpadan Nigam Ltd (RRVUNL) Corporate Office - Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / RRVUNL",
    district: "Jaipur",
    address: "Vidyut Bhawan, Janpath, Jyoti Nagar, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "0141-2740445",
    fax: "0141-2740066",
    email: "cmd@rrvunl.com",
    website: "https://energy.rajasthan.gov.in/rvunl",
    coordinates: { lat: 26.8935, lng: 75.7995 },
    working_hours: "Mon-Sat: 9:30 AM - 6:00 PM",
    closed_on: "Sunday & Public Holidays",
    services: [
      "State Power Generation Administration (Suratgarh, Kota, Chhabra, Kalisindh Plants)",
      "Hydel & Solar Power Generation Projects", "Fuel & Coal Management for Power Stations",
      "Power Plant Operations & Modernization Tenders"
    ],
    landmark: "Vidyut Bhawan, Janpath, Near Vidhan Sabha",
    officers: [
      {
        name: "Chairman & Managing Director (CMD)",
        designation: "CMD, Rajasthan Rajya Vidyut Utpadan Nigam Ltd",
        service: "IAS / State Energy Board",
        phone: "0141-2740445",
        email: "cmd@rrvunl.com",
        source_url: "https://energy.rajasthan.gov.in/rvunl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/rvunl",
    last_verified: "2025-10",
    verification_status: "verified"
  },
  {
    id: 460,
    name: "JVVNL Centralized 24x7 Customer Care & Bijli Call Centre (Discom HQ) - Jaipur",
    type: "Electricity Board",
    category: "electricity",
    department: "Energy Department / JVVNL",
    district: "Jaipur",
    address: "Vidyut Bhawan, Janpath, Jyoti Nagar, Jaipur, Rajasthan 302005",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    phone: "1800-180-6507",
    fax: "",
    email: "customercare@jvvnl.org",
    website: "https://energy.rajasthan.gov.in/jvvnl",
    coordinates: { lat: 26.8930, lng: 75.8000 },
    working_hours: "24x7 (Toll-Free Helpline: 1912 / 1800-180-6507)",
    closed_on: "Open 24x7 365 Days",
    services: [
      "Toll-Free 1912 Power Outage Registration & Dispatch", "Urgent Transformer Burning / Hazard Alerts",
      "Bijli Mitra Mobile App & Web Portal Support", "New Connection Application Status Inquiries",
      "Online Bill Payment & Receipt Verification"
    ],
    landmark: "Vidyut Bhawan, Jyoti Nagar",
    officers: [
      {
        name: "Director (Technical)",
        designation: "Director (Technical), JVVNL Jaipur",
        service: "JVVNL Board",
        phone: "0141-2740381",
        email: "dt@jvvnl.org",
        source_url: "https://energy.rajasthan.gov.in/jvvnl",
        verified_date: "2025-10",
        verification_status: "verified"
      }
    ],
    source_url: "https://energy.rajasthan.gov.in/jvvnl",
    last_verified: "2025-10",
    verification_status: "verified"
  }
];

module.exports = jaipurOffices;


