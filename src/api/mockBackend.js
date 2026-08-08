// Dynamic Mock Engine for CODEX AI Interview Simulator

const STORAGE_KEYS = {
  USER: 'codex_user',
  TOKEN: 'codex_token',
  HISTORY: 'codex_interview_history',
};

// Initial default candidate profile
const defaultUser = {
  id: 'usr_101',
  name: 'Ruthik Student',
  email: 'ruthik@codex.ai',
  role: 'Full Stack Software Engineer',
  experience: 'Intermediate (1-3 years)',
  skills: ['React', 'Node.js', 'Python', 'SQL', 'System Design'],
  readinessScore: 78,
  interviewsCompleted: 12,
  hoursPracticed: 18.5,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
};

const questionBank = {
  React: {
    Easy: [
      {
        id: 'q_react_e1',
        title: 'React Hooks Basics',
        question: 'Explain the difference between `useState` and `useEffect` in React. Provide a small code snippet demonstrating how to fetch data safely using `useEffect`.',
        expectedPoints: ['State management vs side effects', 'Dependency array purpose', 'Cleanup function for memory leaks'],
        hints: ['Think about component lifecycle vs reactive state variables.'],
        starterCode: '// Write your React snippet here\nimport { useState, useEffect } from "react";\n\nfunction ProfileFetcher() {\n  // Implement state and effect\n}'
      },
      {
        id: 'q_react_e2',
        title: 'JSX and Props vs State',
        question: 'What is JSX and how do `props` differ from `state` in React component architecture?',
        expectedPoints: ['Immutability of props', 'Component-owned state', 'Transpilation to React.createElement'],
        hints: ['Focus on data flow direction (top-down vs local).'],
        starterCode: '// Explanation & example\nfunction Parent() {\n  return <Child title="Read-only Prop" />;\n}'
      }
    ],
    Medium: [
      {
        id: 'q_react_m1',
        title: 'Virtual DOM & React Fiber',
        question: 'How does React Virtual DOM reconciliation work? Explain how React Fiber improves scheduling and UI responsiveness.',
        expectedPoints: ['Diffing algorithm O(n) complexity', 'Key prop importance in lists', 'Asynchronous incremental rendering in Fiber'],
        hints: ['Mention how main thread isn\'t blocked during high priority updates.'],
        starterCode: '// Explain Virtual DOM diffing & Fiber interruptible render loops\n'
      },
      {
        id: 'q_react_m2',
        title: 'Custom Hooks & State Optimization',
        question: 'Design a custom React hook `useDebounce(value, delay)` that delays updating a value until a specified timeout has elapsed.',
        expectedPoints: ['useState and useEffect combination', 'Timeout clearing on unmount/re-render', 'Performance enhancement for search inputs'],
        hints: ['Don\'t forget `clearTimeout` inside the cleanup function.'],
        starterCode: 'import { useState, useEffect } from "react";\n\nexport function useDebounce(value, delay) {\n  // Implement custom hook\n}'
      }
    ],
    Hard: [
      {
        id: 'q_react_h1',
        title: 'React Concurrent Mode & Server Components',
        question: 'Differentiate between React Server Components (RSC) and Client Components. How do `useTransition` and `useDeferredValue` assist concurrent state transitions?',
        expectedPoints: ['Zero-bundle-size server rendering', 'Non-blocking UI state updates', 'Suspense boundaries for async data'],
        hints: ['Server components execute exclusively on the server and do not ship JS JS bundle to client.'],
        starterCode: '// Explain RSC vs Client components & code example using useTransition\n'
      }
    ]
  },
  'Node.js': {
    Medium: [
      {
        id: 'q_node_m1',
        title: 'Node.js Event Loop & Microtasks',
        question: 'Explain the phases of the Node.js Event Loop. How do `process.nextTick()`, Promises, and `setTimeout()` differ in queue execution order?',
        expectedPoints: ['Timers, I/O Polling, Check, Close phases', 'Microtask queue vs Macrotask queue', 'nextTick priority over Promises'],
        hints: ['Microtasks run immediately after current operation completes before moving to next event loop phase.'],
        starterCode: '// Order of execution code prediction:\nconsole.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nprocess.nextTick(() => console.log("4"));'
      }
    ]
  },
  Python: {
    Medium: [
      {
        id: 'q_py_m1',
        title: 'Decorators and Generators',
        question: 'Explain Python Decorators and Generators. Write a Python generator function `fibonacci(n)` that yields Fibonacci numbers up to `n` without high memory consumption.',
        expectedPoints: ['`yield` keyword vs `return`', 'Function wrappers and `@decorator` syntax', 'Memory efficiency O(1) space'],
        hints: ['Generators maintain state across yield invocations using iterators.'],
        starterCode: 'def fibonacci(n):\n    # Yield fibonacci numbers\n    pass'
      }
    ]
  },
  'System Design': {
    Hard: [
      {
        id: 'q_sd_h1',
        title: 'Design a High-Throughput Notification Service',
        question: 'Design a scalable real-time notification system capable of sending push notifications, emails, and SMS to 100M active users with high availability and retry queues.',
        expectedPoints: ['Message queue (Kafka / RabbitMQ)', 'Idempotency key handling', 'Rate limiting & exponential backoff', 'Database partitioning for logs'],
        hints: ['Consider decoupling notification triggers from actual message delivery workers.'],
        starterCode: '## System Architecture Overview\n- API Gateway:\n- Message Queue:\n- Worker Fleet:\n- Storage & Cache:'
      }
    ]
  },
  HR: {
    Behavioral: [
      {
        id: 'q_hr_b1',
        title: 'Conflict Resolution & Team Dynamics',
        question: 'Tell me about a time when you had a disagreement with a team member or technical lead regarding an architectural design choice. How did you handle it, and what was the outcome?',
        expectedPoints: ['Situation setup', 'Task objective', 'Action taken (data-driven compromise)', 'Result & key takeaway'],
        hints: ['Use the STAR framework (Situation, Task, Action, Result). Focus on collaboration and data.'],
        starterCode: ''
      },
      {
        id: 'q_hr_b2',
        title: 'Handling Tight Deadlines under Pressure',
        question: 'Describe a situation where a major bug or unexpected requirement surfaced right before a major production deployment deadline. How did you prioritize and communicate?',
        expectedPoints: ['Clear risk assessment', 'Transparent stakeholder communication', 'Pragmatic trade-offs & hotfix strategy'],
        hints: ['Demonstrate composure, clear triage, and accountability.'],
        starterCode: ''
      }
    ]
  }
};

export const mockBackend = {
  getUser: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.USER);
    return stored ? JSON.parse(stored) : defaultUser;
  },

  updateUser: (updatedData) => {
    const current = mockBackend.getUser();
    const newProfile = { ...current, ...updatedData };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newProfile));
    return newProfile;
  },

  login: (email, password) => {
    const user = {
      ...defaultUser,
      email: email || defaultUser.email,
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    localStorage.setItem(STORAGE_KEYS.TOKEN, 'codex_mock_jwt_token_99887766');
    return { token: 'codex_mock_jwt_token_99887766', user };
  },

  register: (name, email, role, experience) => {
    const user = {
      ...defaultUser,
      name,
      email,
      role: role || defaultUser.role,
      experience: experience || defaultUser.experience,
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    localStorage.setItem(STORAGE_KEYS.TOKEN, 'codex_mock_jwt_token_99887766');
    return { token: 'codex_mock_jwt_token_99887766', user };
  },

  getQuestions: (type, tech, difficulty) => {
    if (type === 'HR') {
      return questionBank.HR.Behavioral;
    }
    const techQuestions = questionBank[tech] || questionBank.React;
    const diffQuestions = techQuestions[difficulty] || techQuestions.Medium || techQuestions.Easy || Object.values(techQuestions)[0];
    return diffQuestions;
  },

  evaluateInterviewSession: (sessionData) => {
    const { type, tech, difficulty, answers, durationSeconds } = sessionData;
    const totalQuestions = answers.length;
    let scoreAcc = 82;
    let scoreComm = 88;
    let scoreProb = 80;

    // Evaluate based on length and depth of answers
    const wordCountTotal = answers.reduce((acc, a) => acc + (a.text ? a.text.split(' ').length : 0), 0);
    if (wordCountTotal > 150) {
      scoreAcc += 6;
      scoreComm += 5;
      scoreProb += 7;
    }

    const overallScore = Math.min(98, Math.max(65, Math.round((scoreAcc + scoreComm + scoreProb) / 3)));

    const strengths = [
      `Solid understanding of ${tech || 'core software'} architectural patterns`,
      'Clear, structured response breakdown using industry terminology',
      'Effective time management during live interview environment',
    ];

    const weaknesses = [
      'Could elaborate more on edge case error handling & concurrency scenarios',
      'Provide concrete quantitative metrics when describing past project wins',
    ];

    const recommendations = [
      `Deep dive into advanced ${tech || 'Frontend'} performance profiling tools`,
      'Practice STAR method answers to quantify project impact by percentage gains',
      'Review distributed memory caching & queue patterns',
    ];

    const resultReport = {
      id: `int_${Date.now()}`,
      date: new Date().toISOString(),
      type: type || 'Technical',
      tech: tech || 'React',
      difficulty: difficulty || 'Medium',
      overallScore,
      durationSeconds: durationSeconds || 420,
      scores: {
        accuracy: scoreAcc,
        communication: scoreComm,
        problemSolving: scoreProb,
      },
      aiFeedback: `Candidate demonstrated strong competence in ${tech || 'Technical'} fundamentals. Answers were clearly structured and showed methodical problem-solving skills. To reach senior level benchmarks, focus on proactively addressing edge cases and production scalability.`,
      strengths,
      weaknesses,
      recommendations,
      answers: answers.map((ans, idx) => ({
        questionId: ans.questionId,
        questionTitle: ans.questionTitle || `Question ${idx + 1}`,
        questionText: ans.questionText || '',
        userAnswer: ans.text || '(Voice Answer Submitted)',
        audioRecorded: ans.hasAudio || false,
        idealAnswer: `Ideal Answer: Focus on foundational concepts, practical trade-offs, performance optimization, and concrete real-world usage patterns.`,
        score: Math.min(95, overallScore + (idx % 2 === 0 ? 4 : -3)),
      })),
    };

    // Save to local history
    const history = mockBackend.getHistory();
    history.unshift(resultReport);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));

    // Update user stats
    const user = mockBackend.getUser();
    mockBackend.updateUser({
      interviewsCompleted: (user.interviewsCompleted || 0) + 1,
      hoursPracticed: Math.round(((user.hoursPracticed || 0) + (durationSeconds || 300) / 3600) * 10) / 10,
      readinessScore: Math.round(((user.readinessScore || 75) + overallScore) / 2),
    });

    return resultReport;
  },

  getHistory: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (stored) return JSON.parse(stored);
    
    // Default initial mock history
    const initialHistory = [
      {
        id: 'int_1001',
        date: new Date(Date.now() - 86400000 * 2).toISOString(),
        type: 'Technical',
        tech: 'React',
        difficulty: 'Medium',
        overallScore: 88,
        durationSeconds: 780,
        scores: { accuracy: 90, communication: 85, problemSolving: 89 },
        aiFeedback: 'Excellent grasp of React Hooks, diffing algorithm, and Virtual DOM reconciliation. Clean code style.',
        strengths: ['Hooks lifecycle', 'Virtual DOM explanation'],
        weaknesses: ['Server components deep dive'],
      },
      {
        id: 'int_1002',
        date: new Date(Date.now() - 86400000 * 5).toISOString(),
        type: 'HR',
        tech: 'General HR',
        difficulty: 'Medium',
        overallScore: 82,
        durationSeconds: 540,
        scores: { accuracy: 80, communication: 86, problemSolving: 80 },
        aiFeedback: 'Good communication flow. Structured response using STAR methodology.',
        strengths: ['Clear articulate delivery', 'Conflict resolution story'],
        weaknesses: ['Need more quantifiable metrics in story results'],
      },
      {
        id: 'int_1003',
        date: new Date(Date.now() - 86400000 * 9).toISOString(),
        type: 'Technical',
        tech: 'System Design',
        difficulty: 'Hard',
        overallScore: 76,
        durationSeconds: 1200,
        scores: { accuracy: 74, communication: 78, problemSolving: 76 },
        aiFeedback: 'Good architectural awareness. Needs deeper understanding of message broker retries and database partitioning.',
        strengths: ['Decoupled services layout'],
        weaknesses: ['Queue dead-letter routing details'],
      }
    ];
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(initialHistory));
    return initialHistory;
  },

  getHistoryById: (id) => {
    const history = mockBackend.getHistory();
    return history.find((h) => h.id === id) || history[0];
  }
};
