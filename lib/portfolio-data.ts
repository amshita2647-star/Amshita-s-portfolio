export const profile = {
  name: 'Amshita N U',
  role: 'Developer',
  affiliation: '2nd-Year Computer Science & Engineering Student',
  college: 'Madras Institute of Technology',
  focus: ['Software Engineering', 'Data Structures & Algorithms', 'Object-Oriented Design'],
  email: 'amshita2647@gmail.com',
  image: '/amshita.jpeg',
  github: 'https://github.com/amshita2647-star',
  linkedin:
    'https://www.linkedin.com/in/amshita-n-u-7ab616377?utm_source=share_via&utm_content=profile&utm_medium=member_android',
}

export const typewriterWords = [
  'C  //  C++  //  Java',
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Clean, Optimized Software',
]

export const problemSolving = {
  platforms: [
    { name: 'LeetCode', solved: 3, color: 'primary' as const },
    { name: 'GeeksforGeeks', solved: 2, color: 'emerald' as const },
  ],
  totalSolved: 5,
  milestone: 25,
}

export const techStack = {
  Languages: [
    { name: 'C', level: 85 },
    { name: 'C++', level: 80 },
    { name: 'Java', level: 72 },
  ],
  'CS Core': [
    { name: 'Object-Oriented Programming', level: 82 },
    { name: 'Problem Solving', level: 78 },
  ],
  'Technical Tools': [
    { name: 'Canva', level: 88 },
    { name: 'MS Office', level: 90 },
  ],
}

export const adaptabilitySkills = [
  {
    name: 'Workplace Communication',
    description: 'Clear, structured collaboration across teams.',
    level: 88,
  },
  {
    name: 'Teamwork',
    description: 'Reliable contributor in group engineering environments.',
    level: 85,
  },
]

export const readiness = {
  status: 'Intern-Ready',
  percent: 85,
  label: 'Core Readiness',
}

export const certifications = [
  {
    title: 'Workplace Communication Skill',
    issuer: 'Udemy',
    status: 'Verified' as const,
  },
  {
    title: 'Find the Leader (FLY) Leadership Program',
    issuer: 'CMI (FFE)',
    status: 'In Progress' as const,
  },
]

export const projects = [
  {
    title: 'Sudoku Game',
    language: 'C++',
    description:
      'A fully playable Sudoku engine built on object-oriented principles with an integrated game timer.',
    points: [
      'Designed with clean OOP class structures for the board and solver.',
      'Integrated real-time game timer and validation logic.',
      'Optimized backtracking for fast puzzle generation.',
    ],
    tags: ['C++', 'OOP', 'Algorithms'],
    repo: '#',
  },
  {
    title: 'Student Management System',
    language: 'C',
    description:
      'A structured records system engineered in C focused on efficient data handling and memory optimization.',
    points: [
      'Structured data handling using structs and file I/O.',
      'Memory-optimized storage and retrieval routines.',
      'Modular CRUD operations for student records.',
    ],
    tags: ['C', 'Data Structures', 'File I/O'],
    repo: '#',
  },
]
