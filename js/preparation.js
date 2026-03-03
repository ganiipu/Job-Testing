/* ========================================
   preparation.js — Prep Hub logic
   ======================================== */

// --- Problem Data ---
const PREP_DATA = {
    aptitude: [
        {
            title: "Train Crossing Problem",
            difficulty: "Medium",
            question: "A train 300m long crosses a bridge 500m long in 40 seconds. What is the speed of the train?",
            solution: "Total distance = 300 + 500 = 800m\nTime = 40s\nSpeed = 800/40 = 20 m/s\nSpeed = 20 × (18/5) = 72 km/hr"
        },
        {
            title: "Percentage Increase",
            difficulty: "Easy",
            question: "If the price of an item increases by 20% and then decreases by 20%, what is the net change?",
            solution: "Let original price = 100\nAfter 20% increase = 120\nAfter 20% decrease = 120 × 0.8 = 96\nNet change = -4%\n\nShortcut: -a²/100 = -(20²)/100 = -4%"
        },
        {
            title: "Time and Work",
            difficulty: "Medium",
            question: "A can do a work in 12 days. B can do it in 18 days. In how many days will they finish together?",
            solution: "A's rate = 1/12 per day\nB's rate = 1/18 per day\nCombined rate = 1/12 + 1/18 = 3/36 + 2/36 = 5/36\nTime = 36/5 = 7.2 days"
        },
        {
            title: "Probability — Dice",
            difficulty: "Medium",
            question: "Two dice are thrown. What is the probability that the sum is 7?",
            solution: "Total outcomes = 6 × 6 = 36\nFavorable: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6\nP = 6/36 = 1/6"
        },
        {
            title: "Profit and Loss",
            difficulty: "Easy",
            question: "A shopkeeper sells an item at 25% profit. If CP is $800, find SP.",
            solution: "SP = CP × (1 + profit%/100)\nSP = 800 × 1.25 = $1000"
        },
        {
            title: "Permutations",
            difficulty: "Hard",
            question: "In how many ways can the letters of 'MISSISSIPPI' be arranged?",
            solution: "Total letters = 11\nM=1, I=4, S=4, P=2\nArrangements = 11! / (4! × 4! × 2!)\n= 39916800 / (24 × 24 × 2)\n= 39916800 / 1152\n= 34650"
        }
    ],
    dsa: [
        {
            title: "Two Sum",
            difficulty: "Easy",
            question: "Given an array of integers and a target, return indices of two numbers that add up to the target.",
            solution: "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}\n// Time: O(n), Space: O(n)"
        },
        {
            title: "Reverse a Linked List",
            difficulty: "Easy",
            question: "Reverse a singly linked list iteratively.",
            solution: "function reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while (curr) {\n    let next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}\n// Time: O(n), Space: O(1)"
        },
        {
            title: "Valid Parentheses",
            difficulty: "Easy",
            question: "Given a string with brackets (){}[], determine if the input string is valid.",
            solution: "function isValid(s) {\n  const stack = [];\n  const map = {')':'(', '}':'{', ']':'['};\n  for (let c of s) {\n    if ('({['.includes(c)) {\n      stack.push(c);\n    } else {\n      if (stack.pop() !== map[c]) return false;\n    }\n  }\n  return stack.length === 0;\n}\n// Time: O(n), Space: O(n)"
        },
        {
            title: "Maximum Subarray (Kadane's)",
            difficulty: "Medium",
            question: "Find the contiguous subarray with the largest sum.",
            solution: "function maxSubArray(nums) {\n  let maxSum = nums[0];\n  let currentSum = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    currentSum = Math.max(nums[i], currentSum + nums[i]);\n    maxSum = Math.max(maxSum, currentSum);\n  }\n  return maxSum;\n}\n// Time: O(n), Space: O(1)"
        },
        {
            title: "Binary Search",
            difficulty: "Easy",
            question: "Implement binary search on a sorted array.",
            solution: "function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    let mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    else if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\n// Time: O(log n), Space: O(1)"
        },
        {
            title: "Longest Common Subsequence",
            difficulty: "Hard",
            question: "Find the length of the longest common subsequence of two strings.",
            solution: "function lcs(s1, s2) {\n  const m = s1.length, n = s2.length;\n  const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (s1[i-1] === s2[j-1]) {\n        dp[i][j] = dp[i-1][j-1] + 1;\n      } else {\n        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);\n      }\n    }\n  }\n  return dp[m][n];\n}\n// Time: O(m×n), Space: O(m×n)"
        }
    ],
    technical: [
        {
            title: "OOP — Polymorphism",
            difficulty: "Medium",
            question: "Explain the difference between compile-time and runtime polymorphism with examples.",
            solution: "Compile-time (Static) Polymorphism:\n• Method Overloading — same method name, different parameters\n• Operator Overloading\n• Resolved at compile time\n\nRuntime (Dynamic) Polymorphism:\n• Method Overriding — subclass overrides parent method\n• Uses virtual functions / vtable\n• Resolved at runtime\n\nExample (Java):\nclass Animal { void speak() { \"...\" } }\nclass Dog extends Animal { void speak() { \"Bark!\" } }\nAnimal a = new Dog();\na.speak(); // \"Bark!\" — runtime polymorphism"
        },
        {
            title: "DBMS — Normalization",
            difficulty: "Medium",
            question: "What is 3NF? How is it different from BCNF?",
            solution: "3NF (Third Normal Form):\n• Must be in 2NF\n• No transitive dependency (non-key → non-key)\n\nBCNF (Boyce-Codd Normal Form):\n• Must be in 3NF\n• Every determinant must be a candidate key\n\nDifference:\n• 3NF allows non-key → key dependency\n• BCNF does not allow ANY non-candidate-key determinant\n\nBCNF is stricter. A table can be in 3NF but not BCNF when a non-candidate key determines part of a candidate key."
        },
        {
            title: "CN — TCP vs UDP",
            difficulty: "Easy",
            question: "Compare TCP and UDP protocols.",
            solution: "TCP (Transmission Control Protocol):\n• Connection-oriented (3-way handshake)\n• Reliable — guarantees delivery\n• Ordered — maintains sequence\n• Flow control & congestion control\n• Use: HTTP, FTP, Email\n\nUDP (User Datagram Protocol):\n• Connectionless\n• Unreliable — no delivery guarantee\n• Unordered\n• Faster (less overhead)\n• Use: DNS, Video streaming, Gaming"
        },
        {
            title: "OS — Deadlock Conditions",
            difficulty: "Medium",
            question: "What are the 4 necessary conditions for a deadlock?",
            solution: "All 4 must hold simultaneously:\n\n1. Mutual Exclusion:\n   Resource can be held by only one process\n\n2. Hold and Wait:\n   Process holding resource waits for another\n\n3. No Preemption:\n   Resources can't be forcibly taken away\n\n4. Circular Wait:\n   Circular chain of processes waiting for each other\n\nPrevent deadlock by breaking ANY one of these conditions."
        },
        {
            title: "SQL — Joins",
            difficulty: "Easy",
            question: "Explain different types of SQL joins with examples.",
            solution: "INNER JOIN: Returns matching rows from both tables\nSELECT * FROM A INNER JOIN B ON A.id = B.a_id;\n\nLEFT JOIN: All rows from left + matching from right (NULL if no match)\nSELECT * FROM A LEFT JOIN B ON A.id = B.a_id;\n\nRIGHT JOIN: All rows from right + matching from left\nSELECT * FROM A RIGHT JOIN B ON A.id = B.a_id;\n\nFULL OUTER JOIN: All rows from both, NULL where no match\nSELECT * FROM A FULL OUTER JOIN B ON A.id = B.a_id;\n\nCROSS JOIN: Cartesian product of both tables"
        }
    ],
    hr: [
        {
            title: "Tell me about yourself",
            difficulty: "Easy",
            question: "How should you structure your 'Tell me about yourself' answer?",
            solution: "Use the Present-Past-Future formula:\n\n1. PRESENT: Current role/studies\n   'I'm a final year CS student at XYZ University...'\n\n2. PAST: Relevant experience\n   'I've completed internships at ABC where I worked on...'\n\n3. FUTURE: Why this role\n   'I'm excited about this role because...'\n\n✅ Keep it 1-2 minutes\n✅ Focus on professional, not personal\n✅ Tailor it to the company/role"
        },
        {
            title: "Why should we hire you?",
            difficulty: "Medium",
            question: "How to answer 'Why should we hire you?' effectively?",
            solution: "Formula: Match YOUR strengths to THEIR needs\n\n1. Identify 3 key requirements from the job description\n2. Map each to your skills/experience\n3. Provide brief evidence\n\nExample:\n'You're looking for someone with strong problem-solving skills — I've solved 500+ DSA problems and won 2 hackathons.\n\nYou need a team player — in my last internship, I collaborated across 3 teams to deliver a feature used by 1M users.\n\nYou want someone eager to learn — I've picked up 4 new technologies in the last year through personal projects.'"
        },
        {
            title: "What is your biggest weakness?",
            difficulty: "Medium",
            question: "How to answer the 'biggest weakness' question authentically?",
            solution: "Strategy: Be genuine + show improvement\n\n❌ DON'T SAY:\n• 'I'm a perfectionist' (cliché)\n• 'I work too hard' (dishonest)\n• A critical skill for the role\n\n✅ DO:\n• Pick a real but non-critical weakness\n• Show self-awareness\n• Explain steps you're taking to improve\n\nExample:\n'I used to struggle with delegating tasks because I wanted everything done my way. I've been actively working on this by setting clear expectations and trusting my teammates. In my last project, I delegated 3 major modules and we delivered ahead of schedule.'"
        },
        {
            title: "Where do you see yourself in 5 years?",
            difficulty: "Easy",
            question: "How to answer 'Where do you see yourself in 5 years?'",
            solution: "Show ambition aligned with the company:\n\n1. Express desire to grow within the company\n2. Show interest in skill development\n3. Mention leadership/mentoring goals\n\nExample:\n'In 5 years, I see myself as a senior engineer who has deep expertise in distributed systems. I'd love to have contributed to key products at [Company] and potentially mentored junior engineers.\n\nI'm also interested in eventually taking on technical leadership where I can influence architecture decisions while still staying hands-on with code.'\n\n❌ Avoid: 'I want your job' or 'I'll start my own company'"
        },
        {
            title: "Salary Negotiation",
            difficulty: "Hard",
            question: "How to handle the salary expectation question?",
            solution: "Strategies:\n\n1. REDIRECT (Best if early stage):\n   'I'm flexible and more focused on finding the right role. What's the budgeted range for this position?'\n\n2. RANGE (If pressed):\n   Research market rate on Glassdoor/Levels.fyi\n   Give a range where your target is the low end\n   'Based on my research, $X-Y seems appropriate for this role and my experience level.'\n\n3. COUNTER (If offer is low):\n   'I appreciate the offer. Based on my skills in [X] and market data, I was expecting closer to [Y]. Is there flexibility?'\n\n✅ Always factor in: base, bonus, stock (RSUs), benefits"
        }
    ]
};

// --- Render problems for a category ---
function renderProblems(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const problems = PREP_DATA[category];
    container.innerHTML = problems.map((p, i) => `
    <div class="glass-card problem-card" style="margin-bottom:12px; flex-direction:column; align-items:stretch;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
        <div class="problem-info">
          <h4>${p.title}</h4>
          <p>${p.question}</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-shrink:0;">
          <span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
          <button class="btn btn-sm btn-secondary reveal-btn" onclick="toggleSolution(this)">Show Solution</button>
        </div>
      </div>
      <div class="solution-text">${p.solution}</div>
    </div>
  `).join('');
}

// --- Toggle solution visibility ---
function toggleSolution(btn) {
    const solutionEl = btn.closest('.problem-card').querySelector('.solution-text');
    solutionEl.classList.toggle('visible');
    btn.textContent = solutionEl.classList.contains('visible') ? 'Hide Solution' : 'Show Solution';
}

// --- Tabs logic ---
document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
        });
    });

    // Render all problem sets
    renderProblems('aptitude', 'aptitude-problems');
    renderProblems('dsa', 'dsa-problems');
    renderProblems('technical', 'technical-problems');
    renderProblems('hr', 'hr-problems');
});
