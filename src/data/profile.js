/**
 * ---------------------------------------------------------------------------
 * YOUR PROFILE — edit this file first.
 * ---------------------------------------------------------------------------
 * Everything marked with "TODO" or a `placeholder: true` flag is intentionally
 * unfinished. Search for "TODO" in this file and replace those values.
 *
 * Nothing here should claim an experience, award, or result that you cannot
 * verify. It is much stronger to say "learning" than to invent a credential.
 */

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const profile = {
  name: 'Rushwanth Varma Indukuri',
  displayName: 'Rushwanth Varma',
  firstName: 'Rushwanth',
  initials: 'RV',
  role: 'Student Developer / Aspiring Software Engineer',
  shortRole: 'Student Developer',
  shortBio:
    'Student developer exploring C++, data structures, web development, and AI.',

  // TODO: This copy is intentionally honest and beginner-friendly. Make it yours.
  hero: {
    eyebrow: "Hi, I'm Rushwanth Varma Indukuri",
    titleLead: 'I build thoughtful software',
    titleAccent: 'and learn in public.',
    intro:
      'A student developer exploring C++, data structures, web development, and AI. I care about clean fundamentals, interfaces that feel simple, and projects that keep getting better after the first commit.',
    learningNow: 'React & applied AI',
    foundation: 'C++ · DSA · Web',
  },

  availability: 'Open to internships & collaboration',
  focusAreas: ['C++', 'DSA', 'Web', 'AI'],

  photo: '/images/profile.webp',
  photoAlt:
    'Rushwanth Varma Indukuri, wearing a light patterned shirt, looking to the side.',

  location: 'Bhimavaram, India',
  locationPlaceholder: false,
  email: 'indukurirushwanth@gmail.com',
  emailPlaceholder: false,

  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/indukurirushwanth-coder',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rushwanth-varma-a20a1243b',
      icon: 'linkedin',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/varma_indukuri___/',
      icon: 'instagram',
    },
    {
      label: 'Discord',
      url: 'https://discord.com/users/1404812139830579282',
      icon: 'discord',
    },
  ],

  about: {
    lead:
      'I am a student developer who likes to understand how things work — then make them feel effortless to use.',
    paragraphs: [
      'My curiosity usually starts with a simple question: “How does this actually work?” That has pulled me toward C++ and data structures on one side, and thoughtful front-end development on the other. I enjoy the point where low-level problem solving meets a clean, human interface.',
      'Most of my learning happens by building. I work through fundamentals, rebuild ideas from scratch, and turn small concepts into projects. I care about readable code, interfaces that do not make people think, and the little details that make a page feel finished.',
      'Right now I am strengthening my JavaScript and React skills, practising data structures and algorithms, and exploring practical AI. I am looking for internship opportunities and real projects where I can contribute, learn from feedback, and improve.',
    ],
    principles: [
      {
        title: 'Clarity over cleverness',
        text: 'Readable code and interfaces that explain themselves.',
      },
      {
        title: 'Learn by building',
        text: 'Small, real projects teach more than passive tutorials.',
      },
      {
        title: 'Finish, then refine',
        text: 'A shipped draft is more useful than a perfect plan.',
      },
    ],
    quickFacts: [
      { label: 'Based in', value: 'Bhimavaram, India' },
      {
        label: 'Education',
        value: 'B.Tech · NxtWave Institute of Advanced Technology',
      },
      { label: 'Focus', value: 'C++, DSA & web development' },
      { label: 'Currently learning', value: 'React & applied AI' },
      { label: 'Open to', value: 'Internships & collaborations' },
    ],
  },

  // TODO: Add the degree/program and coursework you want to publish.
  // Do not guess a degree, grade, or date.
  education: {
    entries: [
      {
        institution: 'NxtWave Institute of Advanced Technology',
        program: 'B.Tech',
        specialization: 'Computer Science & Engineering',
        period: '2025 — 2029',
        location: 'Guntur, India',
        coursework: [
          'Add relevant coursework',
          'Add a second subject',
          'Add a third subject',
        ],
        placeholder: true,
        institutionPlaceholder: false,
        programPlaceholder: false,
        periodPlaceholder: false,
        locationPlaceholder: false,
        courseworkPlaceholder: true,
      },
      {
        institution: 'Sri Chaitanya Junior College',
        program: 'Intermediate (MPC)',
        specialization: 'Maths, Physics & Chemistry',
        period: 'Completed 2025',
        location: 'Bhimavaram, India',
        coursework: ['Mathematics', 'Physics', 'Chemistry'],
        score: { obtained: 800, total: 1000 },
        placeholder: false,
        institutionPlaceholder: false,
        programPlaceholder: false,
        periodPlaceholder: false,
        locationPlaceholder: false,
        courseworkPlaceholder: false,
      },
      {
        institution: 'ZPH High School',
        program: 'SSC (10th)',
        specialization: 'Secondary School Certificate',
        period: 'Completed',
        location: 'Bhimavaram, India',
        coursework: ['Mathematics', 'Science', 'Social Studies'],
        score: { obtained: 499, total: 600 },
        placeholder: true,
        institutionPlaceholder: false,
        programPlaceholder: false,
        periodPlaceholder: true,
        locationPlaceholder: false,
        courseworkPlaceholder: false,
      },
    ],
    selfStudy: [
      'Data structures & algorithms',
      'Modern React and the web platform',
      'Applied AI and LLM-powered interfaces',
      'Clean, readable code and testing',
    ],
  },

  learning: {
    intro:
      'A snapshot of what I am actively working on. These are learning goals, not performance claims — no percentages, no invented streaks.',
    tracks: [
      {
        id: 'dsa',
        icon: 'binary',
        title: 'C++ & DSA',
        status: 'In progress',
        description:
          'Working through arrays, strings, recursion, searching, sorting, and core data structures by solving small problems consistently.',
        focus: ['Pattern recognition', 'Complexity', 'Clean C++'],
      },
      {
        id: 'web',
        icon: 'monitor',
        title: 'Web development',
        status: 'In progress',
        description:
          'Strengthening modern JavaScript and React by building complete interfaces, with attention to accessibility, responsiveness, and performance.',
        focus: ['React', 'Semantic HTML', 'CSS systems'],
      },
      {
        id: 'ai',
        icon: 'sparkles',
        title: 'Applied AI',
        status: 'Exploring',
        description:
          'Learning how LLM-powered applications are designed: prompting, retrieval, evaluation, and the UX of showing sources and uncertainty.',
        focus: ['LLM APIs', 'Retrieval', 'Responsible UX'],
      },
    ],
    milestones: [
      {
        label: 'Now',
        title: 'Structured DSA practice',
        text: 'Solve problems regularly and write down the pattern behind each solution.',
        status: 'In progress',
      },
      {
        label: 'Next',
        title: 'Take ResearchLens AI beyond the MVP',
        text: 'Restore a public demo and test retrieval quality against a fixed set of questions.',
        status: 'Upcoming',
      },
      {
        label: 'Future',
        title: 'Ship a full-stack project end to end',
        text: 'Take one idea from database through interface to deployment, and document what broke along the way.',
        status: 'Goal',
      },
    ],
    // TODO: Add only real, verifiable milestones here (courses completed,
    // awards received, measurable project outcomes).
    achievements: [],
    achievementsEmptyMessage:
      'No verified achievements have been added yet. When a course, award, or project outcome is complete, add it in src/data/profile.js — this space is reserved for evidence, not aspirations.',
  },

  contact: {
    intro:
      'Have an internship or a project in mind? I would be glad to hear from you.',
    responseNote: 'I will reply as soon as I can.',
    formNote:
      'This form opens your own email app with the message filled in. It does not send anything automatically, and this site does not store your details.',
  },
}
