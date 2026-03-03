/* ========================================
   companies.js — Company hiring process data & logic
   ======================================== */

const COMPANIES_DATA = [
  {
    name: "Google",
    abbr: "G",
    color: "#4285F4",
    type: "Product",
    package: "$120K - $250K+",
    eligibility: "No strict GPA cutoff. Strong CS fundamentals required. US work authorization.",
    rounds: ["Online Coding Challenge (2 problems)", "Phone Screen (1-2 rounds)", "On-site Virtual Loop (4-5 rounds): Coding, System Design, Googleyness & Leadership"],
    examPattern: {
      sections: [
        { name: "Coding Round", questions: 2, time: "60-90 min" },
        { name: "Phone Screen", questions: "1-2 problems", time: "45 min each" },
        { name: "On-site Loops", questions: "4-5 interviews", time: "45 min each" }
      ]
    },
    syllabus: ["Data Structures & Algorithms (heavy)", "System Design (for experienced)", "Behavioral (Googleyness & Leadership)", "Dynamic Programming", "Graphs & Trees", "Complexity Analysis"],
    tips: "Practice 200+ LeetCode problems (focus on Medium/Hard). Study 'Cracking the Coding Interview'. Mock interviews are crucial. Google values clean, efficient code."
  },
  {
    name: "Amazon",
    abbr: "A",
    color: "#FF9900",
    type: "Product",
    package: "$130K - $220K+",
    eligibility: "3.0+ GPA preferred. Strong DSA skills. US work authorization.",
    rounds: ["Online Assessment (2 coding + work simulation)", "Phone Screen", "On-site Loop (4-5 rounds): Coding, System Design, Leadership Principles"],
    examPattern: {
      sections: [
        { name: "Coding Assessment", questions: 2, time: "70 min" },
        { name: "Work Style Simulation", questions: "Multiple scenarios", time: "20 min" },
        { name: "On-site Loops", questions: "4-5 interviews", time: "60 min each" }
      ]
    },
    syllabus: ["DSA (Arrays, Trees, Graphs, DP)", "System Design / Object-Oriented Design", "Amazon Leadership Principles (16)", "Behavioral Questions (STAR method)", "Scalability & Database Design"],
    tips: "Amazon heavily weighs Leadership Principles. Prepare 2 stories per LP. Practice on LeetCode tagged Amazon problems. Know the STAR method cold."
  },
  {
    name: "Microsoft",
    abbr: "M",
    color: "#00A4EF",
    type: "Product",
    package: "$120K - $200K+",
    eligibility: "3.0+ GPA preferred. No active backlogs. US work authorization.",
    rounds: ["Online Coding Test (2-3 problems)", "Phone Screen", "On-site (3-4 rounds): Coding, System Design", "As-Appropriate (Hiring Manager) Round"],
    examPattern: {
      sections: [
        { name: "Online Test", questions: "2-3", time: "75 min" },
        { name: "Phone Screen", questions: "1-2 problems", time: "45 min" },
        { name: "On-site Interviews", questions: "2-3 coding problems per round", time: "45-60 min each" }
      ]
    },
    syllabus: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "OOP Concepts", "System Design (experienced)", "Problem Solving & Communication"],
    tips: "Microsoft values clean, bug-free code. Practice writing code on a whiteboard or shared doc. Strong communication during problem solving is key."
  },
  {
    name: "Meta (Facebook)",
    abbr: "Me",
    color: "#0668E1",
    type: "Product",
    package: "$140K - $280K+",
    eligibility: "No strict GPA cutoff. Strong coding and system design required.",
    rounds: ["Initial Recruiter Screen", "Technical Phone Screen (1-2 coding problems)", "On-site Loop: 2 Coding, 1 System Design, 1 Behavioral"],
    examPattern: {
      sections: [
        { name: "Phone Screen", questions: "1-2 problems", time: "45 min" },
        { name: "Coding Rounds", questions: "2 sessions, 2 problems each", time: "45 min each" },
        { name: "System Design", questions: 1, time: "45 min" },
        { name: "Behavioral", questions: "Multiple", time: "45 min" }
      ]
    },
    syllabus: ["Data Structures & Algorithms", "System Design (required for E5+)", "Behavioral Questions", "Graph algorithms", "Dynamic Programming", "Concurrency & Threading"],
    tips: "Meta focuses heavily on coding speed and correctness. Practice writing optimal solutions within 20 minutes. System design is critical for senior roles."
  },
  {
    name: "Apple",
    abbr: "Ap",
    color: "#555555",
    type: "Product",
    package: "$130K - $230K+",
    eligibility: "Strong CS background. Relevant domain expertise valued. US work authorization.",
    rounds: ["Recruiter Screen", "Technical Phone Screen (1-2 rounds)", "On-site (5-6 rounds): Coding, System Design, Domain Knowledge, Team Fit"],
    examPattern: {
      sections: [
        { name: "Phone Screen", questions: "1-2 problems", time: "45-60 min" },
        { name: "On-site Rounds", questions: "5-6 interviews", time: "45-60 min each" },
        { name: "Presentation (some teams)", questions: 1, time: "30-45 min" }
      ]
    },
    syllabus: ["Data Structures & Algorithms", "System Design", "Domain-Specific Knowledge (iOS, macOS, ML)", "OOP & Design Patterns", "OS & Low-level Programming", "Team Collaboration"],
    tips: "Apple interviews are team-specific. Research the team you're applying to. Apple values secrecy — don't share interview details. Focus on domain knowledge."
  },
  {
    name: "Netflix",
    abbr: "N",
    color: "#E50914",
    type: "Product",
    package: "$150K - $350K+",
    eligibility: "Senior-level only (Netflix rarely hires new grads). Strong experience required.",
    rounds: ["Recruiter Screen", "Hiring Manager Screen", "Technical Phone Screen", "On-site (4-5 rounds): Coding, System Design, Culture Fit"],
    examPattern: {
      sections: [
        { name: "Recruiter + HM Screen", questions: "Behavioral", time: "30 min each" },
        { name: "Technical Phone", questions: "1-2 problems", time: "60 min" },
        { name: "On-site Loops", questions: "4-5 interviews", time: "45-60 min each" }
      ]
    },
    syllabus: ["Data Structures & Algorithms", "System Design (heavy emphasis)", "Netflix Culture Deck", "Distributed Systems", "Microservices Architecture", "Decision Making & Judgment"],
    tips: "Netflix pays top-of-market with no RSUs — all cash comp. Read the Netflix Culture Deck thoroughly. They value senior, self-directed engineers."
  },
  {
    name: "Stripe",
    abbr: "St",
    color: "#635BFF",
    type: "Startup",
    package: "$130K - $230K+",
    eligibility: "No strict GPA cutoff. Strong engineering skills. US work authorization.",
    rounds: ["Recruiter Screen", "Technical Phone Screen", "On-site: Coding, Bug Squash, System Design, Integration"],
    examPattern: {
      sections: [
        { name: "Phone Screen", questions: 1, time: "60 min" },
        { name: "Coding Interview", questions: 1, time: "60 min" },
        { name: "Bug Squash", questions: 1, time: "60 min" },
        { name: "System Design / Integration", questions: 1, time: "60 min" }
      ]
    },
    syllabus: ["DSA", "Debugging & Code Reading", "System Design", "API Design", "Database Design", "Payments Domain Knowledge (plus)"],
    tips: "Stripe's 'Bug Squash' round is unique — practice reading and debugging unfamiliar code. They value practical engineering over pure algorithm puzzles."
  },
  {
    name: "Salesforce",
    abbr: "SF",
    color: "#00A1E0",
    type: "Product",
    package: "$100K - $180K+",
    eligibility: "3.0+ GPA for new grads. BS/MS in CS or related field.",
    rounds: ["Online Assessment (HackerRank)", "Technical Phone Screen", "On-site (3 rounds): Coding, System Design, Behavioral"],
    examPattern: {
      sections: [
        { name: "Online Assessment", questions: "3-4", time: "90 min" },
        { name: "Phone Screen", questions: "1-2 problems", time: "45 min" },
        { name: "On-site Interviews", questions: "3 rounds", time: "45 min each" }
      ]
    },
    syllabus: ["Data Structures & Algorithms", "Object-Oriented Design", "SQL & Database Design", "REST API Concepts", "Cloud Computing Basics", "Behavioral Questions"],
    tips: "Salesforce interviews are less intense than FAANG. Focus on clean code and good communication. Their Futureforce intern program is a great entry point."
  },
  {
    name: "Uber",
    abbr: "U",
    color: "#000000",
    type: "Product",
    package: "$140K - $250K+",
    eligibility: "Strong CS fundamentals. Experience with large-scale systems preferred.",
    rounds: ["Recruiter Screen", "Technical Phone Screen (2 rounds)", "On-site (4 rounds): Coding, System Design, Behavioral"],
    examPattern: {
      sections: [
        { name: "Phone Screen", questions: "2 problems", time: "45 min each" },
        { name: "Coding Rounds", questions: "2 sessions", time: "45 min each" },
        { name: "System Design", questions: 1, time: "60 min" },
        { name: "Behavioral", questions: "Multiple", time: "45 min" }
      ]
    },
    syllabus: ["DSA (Medium-Hard)", "System Design (Distributed Systems)", "Concurrency & Multithreading", "Database & Caching", "Microservices Architecture", "Behavioral & Leadership"],
    tips: "Uber focuses on practical problem solving. Be ready to discuss trade-offs in system design decisions. Ride-sharing/mapping domain knowledge is a plus."
  },
  {
    name: "Airbnb",
    abbr: "Ab",
    color: "#FF5A5F",
    type: "Startup",
    package: "$130K - $240K+",
    eligibility: "Strong engineering skills. Cultural fit is heavily evaluated.",
    rounds: ["Recruiter Screen", "Technical Phone Screen", "On-site: Coding, System Design, Cross-functional, Core Values"],
    examPattern: {
      sections: [
        { name: "Phone Screen", questions: "1-2 problems", time: "45-60 min" },
        { name: "Coding", questions: "2 sessions", time: "45 min each" },
        { name: "System Design", questions: 1, time: "45 min" },
        { name: "Core Values / Cross-functional", questions: "Behavioral", time: "45 min each" }
      ]
    },
    syllabus: ["DSA", "System Design", "API Design", "Airbnb Core Values", "Cross-functional Collaboration", "Product Thinking"],
    tips: "Airbnb values cultural fit as much as technical skills. Study their core values. Be prepared for unique, practical coding challenges rather than pure LeetCode."
  }
];

// --- Render ---
const companyList = document.getElementById('companyList');
const companyCount = document.getElementById('companyCount');
const noCompanyResults = document.getElementById('noCompanyResults');
const companySearch = document.getElementById('companySearch');
const filterType = document.getElementById('filterType');

function renderCompanies(companies) {
  if (!companies.length) {
    companyList.style.display = 'none';
    noCompanyResults.style.display = 'block';
    companyCount.textContent = '0';
    return;
  }
  companyList.style.display = 'block';
  noCompanyResults.style.display = 'none';
  companyCount.textContent = companies.length;

  companyList.innerHTML = companies.map((c, i) => `
    <div class="glass-card company-card" id="company-${i}" style="margin-bottom:16px;">
      <div class="company-card-header" onclick="toggleCompany(${i})">
        <div class="company-logo" style="background:${c.color};">${c.abbr}</div>
        <div style="flex:1;">
          <h4>${c.name}</h4>
          <div class="company-card-meta">
            <span>📦 ${c.type} Based</span>
            <span>💰 ${c.package}</span>
          </div>
        </div>
        <span class="accordion-icon">▼</span>
      </div>
      <div class="company-details" id="details-${i}">
        <div class="company-details-inner">
          <div class="detail-section">
            <h5>📋 Eligibility</h5>
            <p>${c.eligibility}</p>
          </div>
          <div class="detail-section">
            <h5>🔄 Hiring Rounds</h5>
            <ul>
              ${c.rounds.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>
          <div class="detail-section">
            <h5>📝 Exam Pattern</h5>
            <table class="dsa-table" style="margin-top:8px;">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Questions</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                ${c.examPattern.sections.map(s => `
                  <tr>
                    <td>${s.name}</td>
                    <td>${s.questions}</td>
                    <td>${s.time}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="detail-section">
            <h5>📚 Syllabus</h5>
            <ul>
              ${c.syllabus.map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <div class="detail-section">
            <h5>💡 Tips</h5>
            <p>${c.tips}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleCompany(index) {
  const card = document.getElementById(`company-${index}`);
  const details = document.getElementById(`details-${index}`);

  if (card.classList.contains('open')) {
    card.classList.remove('open');
    details.style.maxHeight = '0';
  } else {
    // Close all others
    document.querySelectorAll('.company-card.open').forEach(c => {
      c.classList.remove('open');
      c.querySelector('.company-details').style.maxHeight = '0';
    });
    card.classList.add('open');
    details.style.maxHeight = details.scrollHeight + 'px';
  }
}

function filterCompanies() {
  const query = companySearch.value.toLowerCase();
  const type = filterType.value;

  const filtered = COMPANIES_DATA.filter(c => {
    const matchQ = !query || c.name.toLowerCase().includes(query);
    const matchT = !type || c.type === type;
    return matchQ && matchT;
  });

  renderCompanies(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
  filterCompanies();
  companySearch.addEventListener('input', filterCompanies);
  filterType.addEventListener('change', filterCompanies);
});
