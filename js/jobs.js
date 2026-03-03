/* ========================================
   jobs.js — Job Portal logic
   ======================================== */

const JOBS_DATA = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    logo: "G",
    logoColor: "#4285F4",
    location: "San Francisco",
    salary: "$120K-160K",
    experience: "1-3 Years",
    role: "Frontend",
    type: "Full-time",
    tags: ["React", "TypeScript", "CSS"],
    posted: "2 days ago",
    description: "Build beautiful, performant user interfaces for Google's consumer products. Collaborate with UX designers and backend teams to deliver world-class experiences.",
    requirements: ["2+ years React experience", "Strong TypeScript skills", "Understanding of web performance", "Experience with design systems"]
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Amazon",
    logo: "A",
    logoColor: "#FF9900",
    location: "Seattle",
    salary: "$140K-200K",
    experience: "3-5 Years",
    role: "Backend",
    type: "Full-time",
    tags: ["Java", "AWS", "Microservices"],
    posted: "1 day ago",
    description: "Design and build scalable backend services powering Amazon's e-commerce platform. Work on high-throughput distributed systems.",
    requirements: ["3+ years Java/Python", "AWS services experience", "Distributed systems knowledge", "Strong problem-solving skills"]
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "Microsoft",
    logo: "M",
    logoColor: "#00A4EF",
    location: "Seattle",
    salary: "$130K-180K",
    experience: "1-3 Years",
    role: "Full Stack",
    type: "Full-time",
    tags: ["C#", ".NET", "React", "Azure"],
    posted: "3 days ago",
    description: "Develop end-to-end features for Microsoft 365 products. Full ownership from database to UI.",
    requirements: ["Experience with C# and .NET", "React or Angular frontend skills", "Azure cloud familiarity", "Agile methodology experience"]
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "Meta",
    logo: "Me",
    logoColor: "#0668E1",
    location: "New York",
    salary: "$150K-220K",
    experience: "3-5 Years",
    role: "Data Science",
    type: "Full-time",
    tags: ["Python", "ML", "TensorFlow", "SQL"],
    posted: "5 days ago",
    description: "Build ML models for content recommendations, ad targeting, and user engagement optimization across Meta's family of apps.",
    requirements: ["Strong ML/DL background", "Python & SQL proficiency", "Experience with TensorFlow/PyTorch", "Published research is a plus"]
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "Stripe",
    logo: "S",
    logoColor: "#635BFF",
    location: "San Francisco",
    salary: "$130K-175K",
    experience: "1-3 Years",
    role: "DevOps",
    type: "Full-time",
    tags: ["Docker", "K8s", "CI/CD", "AWS"],
    posted: "1 week ago",
    description: "Build and maintain CI/CD pipelines, manage Kubernetes clusters, and ensure 99.99% uptime for payment infrastructure.",
    requirements: ["Kubernetes and Docker expertise", "CI/CD pipeline experience", "Cloud platform knowledge", "Monitoring & alerting skills"]
  },
  {
    id: 6,
    title: "Mobile Developer (React Native)",
    company: "Uber",
    logo: "U",
    logoColor: "#000000",
    location: "San Francisco",
    salary: "$135K-185K",
    experience: "1-3 Years",
    role: "Mobile",
    type: "Full-time",
    tags: ["React Native", "JavaScript", "iOS", "Android"],
    posted: "4 days ago",
    description: "Build and optimize Uber's mobile app used by millions daily. Focus on performance and delightful user experience.",
    requirements: ["React Native proficiency", "Published app experience", "Performance optimization skills", "Understanding of native modules"]
  },
  {
    id: 7,
    title: "Junior Software Engineer",
    company: "Salesforce",
    logo: "SF",
    logoColor: "#00A1E0",
    location: "San Francisco",
    salary: "$95K-120K",
    experience: "Fresher",
    role: "Full Stack",
    type: "Full-time",
    tags: ["Java", "Python", "SQL"],
    posted: "Today",
    description: "Join Salesforce as a new grad software engineer. Work on enterprise CRM products used by businesses worldwide.",
    requirements: ["B.S./M.S. in CS or related field", "3.0+ GPA preferred", "Good programming fundamentals", "Strong communication skills"]
  },
  {
    id: 8,
    title: "Frontend Intern",
    company: "Airbnb",
    logo: "Ab",
    logoColor: "#FF5A5F",
    location: "New York",
    salary: "$8,500/month",
    experience: "Fresher",
    role: "Frontend",
    type: "Internship",
    tags: ["React", "HTML/CSS", "JavaScript"],
    posted: "2 days ago",
    description: "12-week frontend internship with potential full-time conversion. Work on Airbnb's web platform serving millions of travelers.",
    requirements: ["HTML, CSS, JavaScript proficiency", "React basics", "Portfolio or GitHub projects", "Currently pursuing BS/MS in CS"]
  },
  {
    id: 9,
    title: "Cloud Architect",
    company: "IBM",
    logo: "I",
    logoColor: "#0530AD",
    location: "Austin",
    salary: "$160K-220K",
    experience: "5+ Years",
    role: "DevOps",
    type: "Full-time",
    tags: ["AWS", "Azure", "GCP", "Terraform"],
    posted: "6 days ago",
    description: "Lead cloud architecture design for enterprise clients. Drive cloud migration strategies and optimize multi-cloud deployments.",
    requirements: ["5+ years cloud experience", "Multi-cloud certifications", "Infrastructure as Code expertise", "Leadership experience"]
  },
  {
    id: 10,
    title: "ML Engineer",
    company: "OpenAI",
    logo: "OA",
    logoColor: "#412991",
    location: "San Francisco",
    salary: "$180K-300K",
    experience: "3-5 Years",
    role: "Data Science",
    type: "Full-time",
    tags: ["Python", "ML", "PyTorch", "Deep Learning"],
    posted: "3 days ago",
    description: "Build and train large language models and AI systems. Push the frontier of artificial intelligence research and deployment.",
    requirements: ["ML model development experience", "Python & PyTorch proficiency", "Research publications preferred", "Experience with large-scale training"]
  },
  {
    id: 11,
    title: "Backend Developer",
    company: "Walmart Global Tech",
    logo: "W",
    logoColor: "#0071CE",
    location: "Austin",
    salary: "$120K-170K",
    experience: "3-5 Years",
    role: "Backend",
    type: "Full-time",
    tags: ["Node.js", "Java", "MongoDB", "Redis"],
    posted: "1 week ago",
    description: "Design backend services for Walmart's e-commerce platform handling millions of transactions. High throughput, low latency systems.",
    requirements: ["Node.js or Java backend experience", "Database design skills", "API development expertise", "Experience with caching strategies"]
  },
  {
    id: 12,
    title: "SDE II (Remote)",
    company: "Atlassian",
    logo: "At",
    logoColor: "#0052CC",
    location: "Remote",
    salary: "$140K-190K",
    experience: "3-5 Years",
    role: "Full Stack",
    type: "Full-time",
    tags: ["Java", "React", "GraphQL", "Kotlin"],
    posted: "5 days ago",
    description: "Build features for Jira & Confluence used by millions of teams worldwide. Fully remote role with excellent work-life balance.",
    requirements: ["3+ years full stack experience", "Java/Kotlin backend skills", "React frontend proficiency", "GraphQL experience preferred"]
  },
  {
    id: 13,
    title: "Android Developer",
    company: "Netflix",
    logo: "N",
    logoColor: "#E50914",
    location: "New York",
    salary: "$140K-200K",
    experience: "1-3 Years",
    role: "Mobile",
    type: "Full-time",
    tags: ["Kotlin", "Android", "MVVM", "Jetpack"],
    posted: "Today",
    description: "Develop and maintain Netflix's Android app with 200M+ subscribers. Focus on video streaming, personalization, and offline features.",
    requirements: ["Kotlin and Android SDK proficiency", "MVVM architecture experience", "Jetpack libraries knowledge", "Published Play Store apps"]
  },
  {
    id: 14,
    title: "New Grad SDE",
    company: "LinkedIn",
    logo: "Li",
    logoColor: "#0A66C2",
    location: "Chicago",
    salary: "$100K-130K",
    experience: "Fresher",
    role: "Full Stack",
    type: "Full-time",
    tags: ["Java", "Python", "React", "SQL"],
    posted: "3 days ago",
    description: "Join LinkedIn's new grad program. Build features powering the world's largest professional network with 900M+ members.",
    requirements: ["B.S./M.S. in CS or related field", "Strong data structures & algorithms", "Basic web development knowledge", "Good communication skills"]
  },
  {
    id: 15,
    title: "Site Reliability Engineer",
    company: "Datadog",
    logo: "DD",
    logoColor: "#632CA6",
    location: "New York",
    salary: "$160K-230K",
    experience: "5+ Years",
    role: "DevOps",
    type: "Full-time",
    tags: ["Go", "Python", "K8s", "Prometheus"],
    posted: "1 week ago",
    description: "Ensure reliability and performance of Datadog's global observability platform. On-call, incident management, and capacity planning at massive scale.",
    requirements: ["5+ years SRE/DevOps experience", "Go or Python proficiency", "Large-scale systems experience", "Strong debugging skills"]
  }
];

// --- Render & Filter ---
const jobGrid = document.getElementById('jobGrid');
const jobCount = document.getElementById('jobCount');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('jobSearch');
const filterRole = document.getElementById('filterRole');
const filterLocation = document.getElementById('filterLocation');
const filterExp = document.getElementById('filterExp');

function renderJobs(jobs) {
  if (!jobs.length) {
    jobGrid.style.display = 'none';
    noResults.style.display = 'block';
    jobCount.textContent = '0';
    return;
  }

  jobGrid.style.display = 'grid';
  noResults.style.display = 'none';
  jobCount.textContent = jobs.length;

  jobGrid.innerHTML = jobs.map(job => `
    <div class="glass-card job-card" onclick="openJobModal(${job.id})" style="cursor:pointer;">
      <div class="job-card-header">
        <div class="job-logo" style="background:${job.logoColor};">${job.logo}</div>
        <div class="job-info">
          <h4>${job.title}</h4>
          <span class="company-name">${job.company}</span>
        </div>
      </div>
      <div class="job-meta">
        <span>📍 ${job.location}</span>
        <span>💼 ${job.experience}</span>
        <span>📋 ${job.type}</span>
      </div>
      <div class="job-tags">
        ${job.tags.map(t => `<span class="btn-tag">${t}</span>`).join('')}
      </div>
      <div class="job-card-footer">
        <span class="salary">${job.salary}</span>
        <span style="font-size:0.8rem; color:var(--text-muted);">${job.posted}</span>
      </div>
    </div>
  `).join('');
}

function filterJobs() {
  const query = searchInput.value.toLowerCase();
  const role = filterRole.value;
  const location = filterLocation.value;
  const exp = filterExp.value;

  const filtered = JOBS_DATA.filter(job => {
    const matchQuery = !query ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.tags.some(t => t.toLowerCase().includes(query));
    const matchRole = !role || job.role === role;
    const matchLoc = !location || job.location === location;
    const matchExp = !exp || job.experience === exp;
    return matchQuery && matchRole && matchLoc && matchExp;
  });

  renderJobs(filtered);
}

// --- Modal ---
function openJobModal(id) {
  const job = JOBS_DATA.find(j => j.id === id);
  if (!job) return;

  document.getElementById('jobModalBody').innerHTML = `
    <div style="display:flex; align-items:center; gap:16px; margin-bottom:24px;">
      <div class="job-logo" style="background:${job.logoColor}; width:56px; height:56px; font-size:1.3rem;">${job.logo}</div>
      <div>
        <h2 style="font-size:1.5rem;">${job.title}</h2>
        <p style="color:var(--text-secondary); margin:0;">${job.company} · ${job.location}</p>
      </div>
    </div>
    <div style="display:flex; gap:16px; flex-wrap:wrap; margin-bottom:20px;">
      <span class="btn-tag">💼 ${job.experience}</span>
      <span class="btn-tag">📋 ${job.type}</span>
      <span class="btn-tag" style="background:rgba(16,185,129,0.15); color:var(--accent-5); border-color:rgba(16,185,129,0.2);">${job.salary}</span>
    </div>
    <div class="job-tags mb-4">
      ${job.tags.map(t => `<span class="btn-tag">${t}</span>`).join('')}
    </div>
    <h4 style="margin-bottom:8px;">About the Role</h4>
    <p style="margin-bottom:20px;">${job.description}</p>
    <h4 style="margin-bottom:8px;">Requirements</h4>
    <ul style="padding-left:20px; list-style:disc; margin-bottom:24px;">
      ${job.requirements.map(r => `<li style="color:var(--text-secondary); margin-bottom:4px; font-size:0.9rem;">${r}</li>`).join('')}
    </ul>
    <div style="display:flex; gap:12px;">
      <button class="btn btn-primary" onclick="alert('Application submitted! 🎉')">Apply Now →</button>
      <button class="btn btn-secondary" onclick="closeJobModal()">Close</button>
    </div>
  `;

  document.getElementById('jobModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeJobModal() {
  document.getElementById('jobModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close on overlay click
document.getElementById('jobModal')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('jobModal')) closeJobModal();
});

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  // Check for search query from homepage
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) searchInput.value = q;

  filterJobs();

  searchInput.addEventListener('input', filterJobs);
  filterRole.addEventListener('change', filterJobs);
  filterLocation.addEventListener('change', filterJobs);
  filterExp.addEventListener('change', filterJobs);
});
