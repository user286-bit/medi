// ============================================================
//  HOSPITALS.JS  –  Firestore CRUD + Helper functions
// ============================================================

// ── Hourly crowd patterns (ML simulation) ───────────────────
// Each array = crowd level for 8AM, 9AM, 10AM, 11AM, 12PM, 1PM, 2PM, 3PM, 4PM, 5PM, 6PM
const HOURLY_PATTERNS = {
  "City General Hospital":    ["low","medium","high","high","high","medium","medium","high","medium","low","low"],
  "Apollo Medical Center":    ["medium","high","high","high","medium","medium","high","high","medium","low","low"],
  "Sunrise Health Clinic":    ["low","low","medium","high","medium","low","low","medium","medium","low","low"],
  "Green Valley Hospital":    ["low","low","low","low","medium","low","low","low","medium","low","low"],
  "Metro Care Hospital":      ["high","high","high","high","medium","medium","high","high","high","medium","low"],
  "Lakeside Medical":         ["low","low","medium","medium","high","medium","low","low","low","low","low"],
  "Sunrise Children Clinic":  ["low","low","low","medium","high","high","medium","low","low","low","low"],
};
const HOURS = ["8AM","9AM","10AM","11AM","12PM","1PM","2PM","3PM","4PM","5PM","6PM"];

// ── Seed initial hospitals if Firestore is empty ─────────────
const SEED_HOSPITALS = [
  { name:"City General Hospital",   address:"12 Main Road, Downtown",     phone:"044-2345-6789", crowd:"low",    lat:13.082, lng:80.270 },
  { name:"Apollo Medical Center",   address:"45 Park Avenue, Westside",   phone:"044-2812-3456", crowd:"high",   lat:13.067, lng:80.237 },
  { name:"Sunrise Health Clinic",   address:"7 Lake Street, North Zone",  phone:"044-2678-9012", crowd:"medium", lat:13.091, lng:80.258 },
  { name:"Green Valley Hospital",   address:"99 Hill Road, East Block",   phone:"044-2501-2345", crowd:"low",    lat:13.074, lng:80.295 },
  { name:"Metro Care Hospital",     address:"3 Station Road, Central",    phone:"044-2234-5678", crowd:"high",   lat:13.060, lng:80.248 },
  { name:"Lakeside Medical",        address:"21 Lake View, South City",   phone:"044-2456-7890", crowd:"low",    lat:13.050, lng:80.260 },
  { name:"Sunrise Children Clinic", address:"56 Garden Lane, West End",   phone:"044-2789-0123", crowd:"medium", lat:13.088, lng:80.230 },
];

// ── Seed hospitals into Firestore (run once) ─────────────────
async function seedHospitalsIfEmpty() {
  const snap = await db.collection("hospitals").limit(1).get();
  if (!snap.empty) return; // Already seeded

  const batch = db.batch();
  SEED_HOSPITALS.forEach(h => {
    const ref = db.collection("hospitals").doc();
    batch.set(ref, {
      ...h,
      lastUpdated: firebase.firestore.FieldValue.serverTimestamp(),
      updatedBy: "System"
    });
  });
  await batch.commit();
  console.log("✅ Hospitals seeded to Firestore");
}

// ── Fetch all hospitals ──────────────────────────────────────
async function fetchHospitals() {
  const snap = await db.collection("hospitals").orderBy("name").get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// ── Update crowd level (Admin only) ─────────────────────────
async function updateCrowdLevel(hospitalId, newCrowd, adminEmail) {
  await db.collection("hospitals").doc(hospitalId).update({
    crowd:       newCrowd,
    lastUpdated: firebase.firestore.FieldValue.serverTimestamp(),
    updatedBy:   adminEmail
  });
}

// ── Real-time listener for hospitals ────────────────────────
function listenToHospitals(callback) {
  return db.collection("hospitals").orderBy("name")
    .onSnapshot(snap => {
      const hospitals = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(hospitals);
    });
}

// ── Format timestamp ─────────────────────────────────────────
function formatTimestamp(ts) {
  if (!ts) return "Never";
  const date = ts.toDate ? ts.toDate() : new Date(ts);
  const now  = new Date();
  const diff = Math.floor((now - date) / 1000); // seconds

  if (diff < 60)   return "Just now";
  if (diff < 3600) return `${Math.floor(diff/60)} min ago`;
  if (diff < 86400)return `${Math.floor(diff/3600)} hr ago`;
  return date.toLocaleDateString("en-IN", { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" });
}

// ── Get best visit time for a hospital ──────────────────────
function getBestTime(hospitalName) {
  const pattern = HOURLY_PATTERNS[hospitalName];
  if (!pattern) return "Evening (after 5PM)";
  const idx = pattern.indexOf("low");
  return idx !== -1 ? HOURS[idx] : "Evening (after 5PM)";
}

// ── Get hourly pattern ────────────────────────────────────────
function getHourlyPattern(hospitalName) {
  return HOURLY_PATTERNS[hospitalName] || Array(11).fill("medium");
}

// ── Crowd color utilities ────────────────────────────────────
function crowdColor(crowd) {
  return { low:"#22c55e", medium:"#f59e0b", high:"#ef4444" }[crowd] || "#94a3b8";
}
function crowdBg(crowd) {
  return { low:"#dcfce7", medium:"#fef9c3", high:"#fee2e2" }[crowd] || "#f1f5f9";
}
function crowdText(crowd) {
  return { low:"#15803d", medium:"#92400e", high:"#b91c1c" }[crowd] || "#64748b";
}
function waitTime(crowd) {
  return { low:"~5 min", medium:"~20 min", high:"~45+ min" }[crowd] || "Unknown";
}
function crowdEmoji(crowd) {
  return { low:"🟢", medium:"🟡", high:"🔴" }[crowd] || "⚪";
}