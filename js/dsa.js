/* ========================================
   dsa.js — DSA Preparation Sheet logic
   ======================================== */

const DSA_TOPICS = [
    {
        name: "Arrays",
        icon: "📊",
        problems: [
            { id: "arr-1", name: "Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
            { id: "arr-2", name: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
            { id: "arr-3", name: "Contains Duplicate", difficulty: "Easy", link: "https://leetcode.com/problems/contains-duplicate/" },
            { id: "arr-4", name: "Maximum Subarray (Kadane's)", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
            { id: "arr-5", name: "Product of Array Except Self", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" },
            { id: "arr-6", name: "3Sum", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" },
            { id: "arr-7", name: "Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" },
            { id: "arr-8", name: "Next Permutation", difficulty: "Medium", link: "https://leetcode.com/problems/next-permutation/" },
            { id: "arr-9", name: "Merge Intervals", difficulty: "Medium", link: "https://leetcode.com/problems/merge-intervals/" },
            { id: "arr-10", name: "Trapping Rain Water", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" }
        ]
    },
    {
        name: "Strings",
        icon: "🔤",
        problems: [
            { id: "str-1", name: "Valid Anagram", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
            { id: "str-2", name: "Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
            { id: "str-3", name: "Longest Substring Without Repeating", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
            { id: "str-4", name: "Longest Palindromic Substring", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
            { id: "str-5", name: "Group Anagrams", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" },
            { id: "str-6", name: "String to Integer (atoi)", difficulty: "Medium", link: "https://leetcode.com/problems/string-to-integer-atoi/" },
            { id: "str-7", name: "Longest Common Prefix", difficulty: "Easy", link: "https://leetcode.com/problems/longest-common-prefix/" },
            { id: "str-8", name: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" }
        ]
    },
    {
        name: "Linked List",
        icon: "🔗",
        problems: [
            { id: "ll-1", name: "Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
            { id: "ll-2", name: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
            { id: "ll-3", name: "Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
            { id: "ll-4", name: "Remove Nth Node From End", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
            { id: "ll-5", name: "Add Two Numbers", difficulty: "Medium", link: "https://leetcode.com/problems/add-two-numbers/" },
            { id: "ll-6", name: "Copy List with Random Pointer", difficulty: "Medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
            { id: "ll-7", name: "LRU Cache", difficulty: "Medium", link: "https://leetcode.com/problems/lru-cache/" },
            { id: "ll-8", name: "Merge K Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" }
        ]
    },
    {
        name: "Stack & Queue",
        icon: "📚",
        problems: [
            { id: "sq-1", name: "Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
            { id: "sq-2", name: "Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
            { id: "sq-3", name: "Next Greater Element I", difficulty: "Easy", link: "https://leetcode.com/problems/next-greater-element-i/" },
            { id: "sq-4", name: "Daily Temperatures", difficulty: "Medium", link: "https://leetcode.com/problems/daily-temperatures/" },
            { id: "sq-5", name: "Implement Queue using Stacks", difficulty: "Easy", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
            { id: "sq-6", name: "Largest Rectangle in Histogram", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
            { id: "sq-7", name: "Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" }
        ]
    },
    {
        name: "Trees",
        icon: "🌳",
        problems: [
            { id: "tr-1", name: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
            { id: "tr-2", name: "Invert Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/invert-binary-tree/" },
            { id: "tr-3", name: "Same Tree", difficulty: "Easy", link: "https://leetcode.com/problems/same-tree/" },
            { id: "tr-4", name: "Binary Tree Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
            { id: "tr-5", name: "Validate BST", difficulty: "Medium", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
            { id: "tr-6", name: "Lowest Common Ancestor of BST", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
            { id: "tr-7", name: "Construct Binary Tree from Preorder & Inorder", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
            { id: "tr-8", name: "Binary Tree Maximum Path Sum", difficulty: "Hard", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
            { id: "tr-9", name: "Serialize and Deserialize Binary Tree", difficulty: "Hard", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }
        ]
    },
    {
        name: "Graphs",
        icon: "🕸️",
        problems: [
            { id: "gr-1", name: "Number of Islands", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-islands/" },
            { id: "gr-2", name: "Clone Graph", difficulty: "Medium", link: "https://leetcode.com/problems/clone-graph/" },
            { id: "gr-3", name: "Course Schedule", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule/" },
            { id: "gr-4", name: "Pacific Atlantic Water Flow", difficulty: "Medium", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
            { id: "gr-5", name: "Rotting Oranges", difficulty: "Medium", link: "https://leetcode.com/problems/rotting-oranges/" },
            { id: "gr-6", name: "Word Ladder", difficulty: "Hard", link: "https://leetcode.com/problems/word-ladder/" },
            { id: "gr-7", name: "Dijkstra's Shortest Path", difficulty: "Medium", link: "https://leetcode.com/problems/network-delay-time/" },
            { id: "gr-8", name: "Alien Dictionary", difficulty: "Hard", link: "https://leetcode.com/problems/alien-dictionary/" }
        ]
    },
    {
        name: "Dynamic Programming",
        icon: "🧩",
        problems: [
            { id: "dp-1", name: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
            { id: "dp-2", name: "House Robber", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber/" },
            { id: "dp-3", name: "Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/" },
            { id: "dp-4", name: "Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
            { id: "dp-5", name: "Word Break", difficulty: "Medium", link: "https://leetcode.com/problems/word-break/" },
            { id: "dp-6", name: "0/1 Knapsack", difficulty: "Medium", link: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/" },
            { id: "dp-7", name: "Longest Common Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-common-subsequence/" },
            { id: "dp-8", name: "Edit Distance", difficulty: "Medium", link: "https://leetcode.com/problems/edit-distance/" },
            { id: "dp-9", name: "Partition Equal Subset Sum", difficulty: "Medium", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
            { id: "dp-10", name: "Burst Balloons", difficulty: "Hard", link: "https://leetcode.com/problems/burst-balloons/" }
        ]
    },
    {
        name: "Recursion & Backtracking",
        icon: "🔄",
        problems: [
            { id: "rb-1", name: "Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
            { id: "rb-2", name: "Permutations", difficulty: "Medium", link: "https://leetcode.com/problems/permutations/" },
            { id: "rb-3", name: "Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" },
            { id: "rb-4", name: "Letter Combinations of a Phone Number", difficulty: "Medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
            { id: "rb-5", name: "N-Queens", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/" },
            { id: "rb-6", name: "Sudoku Solver", difficulty: "Hard", link: "https://leetcode.com/problems/sudoku-solver/" },
            { id: "rb-7", name: "Word Search", difficulty: "Medium", link: "https://leetcode.com/problems/word-search/" }
        ]
    },
    {
        name: "Binary Search",
        icon: "🔍",
        problems: [
            { id: "bs-1", name: "Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
            { id: "bs-2", name: "Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
            { id: "bs-3", name: "Find Minimum in Rotated Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
            { id: "bs-4", name: "Search a 2D Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix/" },
            { id: "bs-5", name: "Koko Eating Bananas", difficulty: "Medium", link: "https://leetcode.com/problems/koko-eating-bananas/" },
            { id: "bs-6", name: "Median of Two Sorted Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" }
        ]
    },
    {
        name: "Greedy & Bit Manipulation",
        icon: "⚡",
        problems: [
            { id: "gb-1", name: "Jump Game", difficulty: "Medium", link: "https://leetcode.com/problems/jump-game/" },
            { id: "gb-2", name: "Gas Station", difficulty: "Medium", link: "https://leetcode.com/problems/gas-station/" },
            { id: "gb-3", name: "Activity Selection", difficulty: "Easy", link: "https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/" },
            { id: "gb-4", name: "Single Number", difficulty: "Easy", link: "https://leetcode.com/problems/single-number/" },
            { id: "gb-5", name: "Number of 1 Bits", difficulty: "Easy", link: "https://leetcode.com/problems/number-of-1-bits/" },
            { id: "gb-6", name: "Counting Bits", difficulty: "Easy", link: "https://leetcode.com/problems/counting-bits/" },
            { id: "gb-7", name: "Task Scheduler", difficulty: "Medium", link: "https://leetcode.com/problems/task-scheduler/" }
        ]
    }
];

// --- LocalStorage helpers ---
const STORAGE_KEY = 'dsa_progress';

function getProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        renderDSA();
    }
}

// --- Render ---
let currentFilter = '';

function renderDSA() {
    const container = document.getElementById('dsaTopics');
    const progress = getProgress();

    let totalProblems = 0;
    let totalDone = 0;

    container.innerHTML = DSA_TOPICS.map((topic, ti) => {
        const filteredProblems = currentFilter
            ? topic.problems.filter(p => p.difficulty === currentFilter)
            : topic.problems;

        const done = filteredProblems.filter(p => progress[p.id]).length;
        totalProblems += filteredProblems.length;
        totalDone += done;
        const pct = filteredProblems.length ? Math.round((done / filteredProblems.length) * 100) : 0;

        if (!filteredProblems.length) return '';

        return `
      <div class="accordion-item" id="topic-${ti}" style="margin-bottom:16px;">
        <div class="accordion-header" onclick="toggleTopic(${ti})">
          <div class="topic-header" style="flex:1;">
            <h4>${topic.icon} ${topic.name} <span style="color:var(--text-muted); font-weight:400; font-size:0.9rem;">(${filteredProblems.length} problems)</span></h4>
            <div class="topic-progress">
              <span>${done}/${filteredProblems.length}</span>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${pct}%;"></div>
              </div>
              <span>${pct}%</span>
            </div>
          </div>
          <span class="accordion-icon">▼</span>
        </div>
        <div class="accordion-body" id="topicBody-${ti}">
          <div class="accordion-body-inner">
            <table class="dsa-table">
              <thead>
                <tr>
                  <th class="check-col">✓</th>
                  <th>#</th>
                  <th>Problem</th>
                  <th>Difficulty</th>
                  <th>Link</th>
                </tr>
              </thead>
              <tbody>
                ${filteredProblems.map((p, pi) => `
                  <tr>
                    <td class="check-col">
                      <input type="checkbox" id="check-${p.id}" ${progress[p.id] ? 'checked' : ''} onchange="toggleProblem('${p.id}')">
                    </td>
                    <td>${pi + 1}</td>
                    <td style="${progress[p.id] ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${p.name}</td>
                    <td><span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span></td>
                    <td><a href="${p.link}" target="_blank" rel="noopener" class="problem-link">Solve →</a></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    }).join('');

    // Update overall progress
    document.getElementById('totalDone').textContent = totalDone;
    document.getElementById('totalProblems').textContent = totalProblems;
    const overallPct = totalProblems ? Math.round((totalDone / totalProblems) * 100) : 0;
    document.getElementById('totalProgressBar').style.width = overallPct + '%';
}

function toggleTopic(index) {
    const item = document.getElementById(`topic-${index}`);
    const body = document.getElementById(`topicBody-${index}`);

    if (item.classList.contains('open')) {
        item.classList.remove('open');
        body.style.maxHeight = '0';
    } else {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
    }
}

function toggleProblem(id) {
    const progress = getProgress();
    progress[id] = !progress[id];
    if (!progress[id]) delete progress[id];
    saveProgress(progress);
    renderDSA();

    // Re-open any currently open topics
    document.querySelectorAll('.accordion-item.open').forEach(item => {
        const body = item.querySelector('.accordion-body');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderDSA();

    document.getElementById('difficultyFilter').addEventListener('change', (e) => {
        currentFilter = e.target.value;
        renderDSA();
    });
});
