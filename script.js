// ------------------------------------------------------------
// SparkMatch – Vanilla JS matching app
// ------------------------------------------------------------

/* ======================== Mock partner dataset ======================== */
const partnerDatabase = [
  {
    name: "Avery Patel",
    age: 27,
    gender: "female",
    city: "Portland, OR",
    goal: "serious",
    interests: ["Travel", "Fitness", "Food", "Movies"],
    vibe: "ambivert",
    bio: "Graphic designer who loves weekend hikes and trying new restaurants."
  },
  {
    name: "Mateo Ruiz",
    age: 31,
    gender: "male",
    city: "Mexico City",
    goal: "casual",
    interests: ["Gaming", "Tech", "Movies", "Food"],
    vibe: "extrovert",
    bio: "Software engineer by day, salsa dancer by night. Always down for a game night."
  },
  {
    name: "Sofia Andersson",
    age: 24,
    gender: "female",
    city: "Stockholm",
    goal: "serious",
    interests: ["Reading", "Travel", "Fitness"],
    vibe: "introvert",
    bio: "Linguist and amateur pianist who enjoys quiet cafés and city walks."
  },
  {
    name: "Liam O'Connor",
    age: 29,
    gender: "male",
    city: "Dublin",
    goal: "friendship first",
    interests: ["Music", "Gaming", "Movies"],
    vibe: "ambivert",
    bio: "Project manager who believes shared hobbies build the best connections."
  },
  {
    name: "Nia Brooks",
    age: 33,
    gender: "female",
    city: "Los Angeles",
    goal: "serious",
    interests: ["Fitness", "Food", "Travel"],
    vibe: "extrovert",
    bio: "Fitness trainer passionate about wellness, travel, and good food."
  },
  {
    name: "Julian Soto",
    age: 26,
    gender: "male",
    city: "Barcelona",
    goal: "casual",
    interests: ["Music", "Travel", "Food"],
    vibe: "introvert",
    bio: "Travel blogger who captures street art and enjoys quiet evenings."
  },
  {
    name: "Olivia Chen",
    age: 30,
    gender: "female",
    city: "Vancouver",
    goal: "serious",
    interests: ["Tech", "Reading", "Fitness"],
    vibe: "ambivert",
    bio: "Data analyst who balances hiking trips with board game nights."
  },
  {
    name: "Ethan Knight",
    age: 28,
    gender: "male",
    city: "Melbourne",
    goal: "friendship first",
    interests: ["Gaming", "Movies", "Food"],
    vibe: "extrovert",
    bio: "Marketer who loves weekend surf trips and trying out new tech gadgets."
  },
  {
    name: "Zahra El-Masri",
    age: 25,
    gender: "female",
    city: "Cairo",
    goal: "serious",
    interests: ["Reading", "Food", "Travel"],
    vibe: "introvert",
    bio: "Architect interested in sustainable design and exploring ancient history."
  },
  {
    name: "Riley Morgan",
    age: 35,
    gender: "non-binary",
    city: "Seattle",
    goal: "casual",
    interests: ["Tech", "Music", "Fitness"],
    vibe: "ambivert",
    bio: "Product designer who enjoys coffee runs and weekend pottery classes."
  },
  {
    name: "Penelope Diaz",
    age: 22,
    gender: "female",
    city: "Lisbon",
    goal: "serious",
    interests: ["Movies", "Food", "Reading"],
    vibe: "introvert",
    bio: "Student of literature who loves board games and indie concerts."
  },
  {
    name: "Xavier Greene",
    age: 40,
    gender: "male",
    city: "New York",
    goal: "serious",
    interests: ["Tech", "Gaming", "Fitness"],
    vibe: "extrovert",
    bio: "Entrepreneur who stays active, reads sci‑fi, and mentors startup founders."
  }
];

/* ======================== State & DOM references ======================== */
const form = document.getElementById('profileForm');
const resultsSection = document.getElementById('results');
const matchesGrid = document.getElementById('matchesGrid');
const retakeBtn = document.getElementById('retakeBtn');

let userProfile = null; // will hold the saved form data

/* ======================== localStorage helpers ======================== */
function saveUserProfile(profile) {
  localStorage.setItem('sparkMatchProfile', JSON.stringify(profile));
  userProfile = profile;
  // Show Retake button, hide if needed
  if (retakeBtn) retakeBtn.style.display = 'inline-block';
}

function loadUserProfile() {
  const stored = localStorage.getItem('sparkMatchProfile');
  if (stored) {
    userProfile = JSON.parse(stored);
    populateForm(userProfile);
    if (retakeBtn) retakeBtn.style.display = 'inline-block';
  } else {
    userProfile = null;
    if (retakeBtn) retakeBtn.style.display = 'none';
  }
}

function clearUserProfile() {
  localStorage.removeItem('sparkMatchProfile');
  userProfile = null;
  if (retakeBtn) retakeBtn.style.display = 'none';
  form.reset();
}

/* ======================== Populate form from saved profile ======================== */
function populateForm(profile) {
  if (!profile) return;
  document.getElementById('name').value = profile.name || '';
  document.getElementById('age').value = profile.age || '';
  document.getElementById('gender').value = profile.gender || 'any';
  document.getElementById('city').value = profile.city || '';
  document.getElementById('prefGender').value = profile.preferredGender || 'any';

  // age range inputs – if present
  const ageMinInp = document.getElementById('ageMin');
  const ageMaxInp = document.getElementById('ageMax');
  if (profile.ageMin !== undefined && ageMinInp) ageMinInp.value = profile.ageMin;
  if (profile.ageMax !== undefined && ageMaxInp) ageMaxInp.value = profile.ageMax;

  document.getElementById('goal').value = profile.goal || 'any';

  // interests checkboxes
  const interestNodes = document.querySelectorAll('input[name="interest"]');
  interestNodes.forEach(inp => {
    inp.checked = profile.interests && profile.interests.includes(inp.value);
  });

  document.getElementById('vibe').value = profile.vibe || 'any';
  document.getElementById('bio').value = profile.bio || '';
}

/* ======================== Extract form data ======================== */
function extractFormData() {
  const name = document.getElementById('name').value.trim();
  const age = Number(document.getElementById('age').value.trim());
  const gender = document.getElementById('gender').value.trim();
  const city = document.getElementById('city').value.trim();

  const preferredGender = document.getElementById('prefGender').value.trim();

  const ageMin = document.getElementById('ageMin') ?
    (document.getElementById('ageMin').value.trim() ? Number(document.getElementById('ageMin').value) : null) : null;
  const ageMax = document.getElementById('ageMax') ?
    (document.getElementById('ageMax').value.trim() ? Number(document.getElementById('ageMax').value) : null) : null;

  const goal = document.getElementById('goal').value.trim();

  const interests = Array.from(document.querySelectorAll('input[name="interest"]:checked'))
    .map(i => i.value);

  const vibe = document.getElementById('vibe').value.trim();
  const bio = document.getElementById('bio').value.trim();

  return {
    name, age, gender, city,
    preferredGender, ageMin, ageMax,
    goal, interests, vibe, bio
  };
}

/* ======================== Compatibility calculation ======================== */
function computeCompatibility(user, partner) {
  let points = 0;
  const maxPoints = 100; // 5 criteria * 20 each

  // 1️⃣ Gender match
  if (user.preferredGender !== 'any' && partner.gender === user.preferredGender) {
    points += 20;
  } else if (user.preferredGender === 'any') {
    points += 20; // no preference = full points
  }

  // 2️⃣ Age range
  const minOk = user.ageMin === null || partner.age >= user.ageMin;
  const maxOk = user.ageMax === null || partner.age <= user.ageMax;

  if (user.ageMin === null && user.ageMax === null) {
  points += 20;
  } else if (minOk && maxOk) {
  points += 20;
  } else if (minOk || maxOk) {
  points += 10;
  }

  // 3️⃣ Relationship goal match
  if (user.goal !== 'any' && partner.goal === user.goal) {
    points += 20;
  } else if (user.goal === 'any') {
    points += 20;
  }

  // 4️⃣ Shared interests
  if (user.interests.length === 0) {
    // no preference → full points
    points += 20;
  } else {
    const shared = user.interests.filter(i => partner.interests.includes(i)).length;
    points += Math.round((shared / user.interests.length) * 20);
  }

  // 5️⃣ Personality vibe match
  if (user.vibe !== 'any' && partner.vibe === user.vibe) {
    points += 20;
  } else if (user.vibe === 'any') {
    points += 20;
  }

  // Clamp to 0–100
  return Math.min(Math.max(points, 0), 100);
}

/* ======================== Generate "Why you matched" text ======================== */
function generateWhyMatched(user, partner, score) {
  const reasons = [];

  if (user.preferredGender !== 'any' && partner.gender === user.preferredGender) {
    reasons.push(`matches your preferred gender (${partner.gender}).`);
  }
  if (user.ageMin !== null && partner.age >= user.ageMin) {
    reasons.push(`is ${partner.age} years old, within your age range.`);
  }
  if (user.goal !== 'any' && partner.goal === user.goal) {
    reasons.push(`shares your relationship goal: ${partner.goal}.`);
  }
  const shared = user.interests.filter(i => partner.interests.includes(i));
  if (shared.length > 0) {
    reasons.push(`has ${shared.length} shared interest${shared.length > 1 ? 's' : ''}: ${shared.slice(0,3).join(', ')}.`);
  }
  if (user.vibe !== 'any' && partner.vibe === user.vibe) {
    reasons.push(`has a ${partner.vibe} vibe, like you.`);
  }
  if (reasons.length === 0) {
    reasons.push('has a compatible profile based on our initial scoring.');
  }
  return reasons.join(' ');
}

/* ======================== Render match cards ======================== */
function renderMatches(matches) {
  if (!matches || matches.length === 0) {
    matchesGrid.innerHTML = '<p style="text-align:center;color:#666;padding:2rem;">No matches found – try adjusting your preferences.</p>';
    resultsSection.style.display = 'block';
    return;
  }

  // Take top 5 (or fewer)
  const top = matches.slice(0, 5);

  const html = top.map(p => {
    const why = generateWhyMatched(userProfile, p, p.score);
    const shared = userProfile.interests.filter(i => p.interests.includes(i));
    return `
      <article class="match-card">
        <span class="compat-badge">${p.score}% Compatible</span>
        <h3>${p.name}</h3>
        <div class="meta">
          ${p.age} • ${p.city}
        </div>
        <p class="bio" style="margin:8px 12px 4px;">${p.bio}</p>
        <div class="shared-interests">
          Shared interests: <strong>${shared.length > 0 ? shared.slice(0,3).join(', ') : 'None'}</strong>
        </div>
        <p class="wy-matched"><strong>Why you matched:</strong> ${why}</p>
        <button class="connect-btn" onclick="alert('Say hi to ${p.name} – they might be your spark!')">Connect / Say Hi</button>
      </article>
    `;
  }).join('');

  matchesGrid.innerHTML = html;
  resultsSection.style.display = 'block';
}

/* ======================== Main matchmaking function ======================== */
function findMatches() {
  const user = extractFormData();
  if (!user.name || !user.age) {
    alert('Please fill in at least name and age.');
    return;
  }

  // Save profile for persistence
  saveUserProfile(user);

  // Compute score for every partner
const eligible = partnerDatabase.filter((partner) => {
  const minOk = user.ageMin === null || partner.age >= user.ageMin;
  const maxOk = user.ageMax === null || partner.age <= user.ageMax;
  return minOk && maxOk;
});

const pool = eligible.length > 0 ? eligible : partnerDatabase;
const results = pool.map((partner) => ({
  ...partner,
  score: computeCompatibility(user, partner),
}));

  //const results = partnerDatabase.map(partner => {
   // const score = computeCompatibility(user, partner);
    //return { ...partner, score };
  //});

  // Sort descending by score
  results.sort((a, b) => b.score - a.score);

  // Render top matches
  renderMatches(results);
}

/* ======================== Event listeners ======================== */
document.addEventListener('DOMContentLoaded', () => {
  // Load saved profile on start
  loadUserProfile();

  // Form submission
  form.addEventListener('submit', e => {
    e.preventDefault();
    findMatches();
  });

  // Retake / Edit preferences
  if (retakeBtn) {
    retakeBtn.addEventListener('click', () => {
      clearUserProfile();
      // Reset form and hide results
      form.reset();
      resultsSection.style.display = 'none';
      matchesGrid.innerHTML = '';
    });
  }
});

// Helper exposed for inline onclick in HTML (Connect button) – keep it simple
window.sayHi = function(name) {
  alert(`Say hi to ${name} – they might be your spark!`);
};
