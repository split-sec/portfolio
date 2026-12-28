// All the text on the site lives here. Edit this file to update the page.

export const profile = {
  name: 'Shyam Venkatesh',
  initials: 'SV',
  photo: '/profile.jpg' as string | null,
  headline: 'Software engineer building scalable backends and web apps',
  about: [
    'I am a software engineer with 4 years of experience building production web applications and backend services with Python, Django, React, TypeScript, Java, Spring Boot and AWS.',
    'I like designing REST APIs, breaking monoliths into microservices, and building asynchronous systems that recover well when things fail.',
  ],
  outsideWork: [
    'On weekends I play cricket, and I am working on my skills so I can play more white-ball and red-ball cricket. I also play badminton, table tennis, volleyball and football.',
    'I love cooking, and I am trying to make my kitchen better and grow my repertoire of recipes.',
    'I watch anime, and as a result I learned Japanese.',
    'You will always find me with an earphone on, because I love music.',
  ],
  location: 'Coimbatore, Tamil Nadu',
  education: 'B.E. Electronics and Communication Engineering, Knowledge Institute of Technology, 2019–2023',
  email: 'shyamvenkat007@gmail.com',
  github: 'https://github.com/split-sec',
  linkedin: 'https://www.linkedin.com/in/shyam-venkatesh',
};

// Photos that pop up beside the page. Put files in public/memories/ and set
// `photo` to e.g. '/memories/goa.jpg'. `section` is where each one appears.
export const memories = [
  { section: 'about', effect: 'drop', side: 'right', photo: '/memories/cricket.jpg' as string | null, caption: 'Trophy day' },
  { section: 'experience', effect: 'swing', side: 'left', photo: '/memories/coding.jpg' as string | null, caption: 'At the keyboard' },
  { section: 'skills', effect: 'flip', side: 'right', photo: '/memories/badminton.jpg' as string | null, caption: 'On the badminton court' },
  { section: 'projects', effect: 'develop', side: 'left', photo: '/memories/sunset.jpg' as string | null, caption: 'Evening skies' },
];

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Paperflite Marketing Technologies',
    dates: 'Jan 2025 – Present',
    points: [
      'Split a legacy monolith into 12+ Java/Spring Boot microservices, reducing deployment dependencies by 60%.',
      'Led migration and optimisation of systems handling 40M+ records, cutting P99 API latency by 65%.',
      'Built Django and fastmcp services for Paperflite MCP, integrating 8+ agentic tools.',
    ],
  },
  {
    role: 'Product Engineer',
    company: 'CodingMart Technologies',
    dates: 'Oct 2022 – Dec 2024',
    points: [
      'Built a B2B/B2C sports fantasy platform from scratch with React, Node.js, TypeScript and AWS.',
      'Developed an eDiscovery platform with Angular, Java and Spring Boot.',
      'Built features across frontend, backend, APIs, databases and cloud infrastructure.',
    ],
  },
];

export const projects = [
  // `details` shows in the pop-up. Add `repo` and `live` addresses when you have them.
  // To use a screenshot, put it in public/thumbnails/ and change `thumbnail`.
  {
    title: 'Netflix tech feature implementation',
    description: 'My own implementation of a feature drawn from Netflix engineering.',
    details: [
      'The goal is to take one feature from Netflix engineering and build my own version of it.',
      'The focus is on understanding the design choices behind it and how they hold up at scale.',
    ],
    tags: ['System design'],
    thumbnail: '/thumbnails/netflix.svg',
    repo: null as string | null,
    live: null as string | null,
  },
  {
    title: 'Rate limiter',
    description: 'A rate limiter that controls how many requests a client can make in a given time.',
    details: [
      'A rate limiter protects a service by capping how many requests each client can send in a time window.',
      'Requests within the limit pass through, and the rest are turned away until there is room again.',
    ],
    tags: ['System design', 'Backend'],
    thumbnail: '/thumbnails/rate-limiter.svg',
    repo: null as string | null,
    live: null as string | null,
  },
  {
    title: 'Firecracker with Go on AWS',
    description: 'Running lightweight Firecracker microVMs on AWS, controlled from Go.',
    details: [
      'Firecracker is an open source virtual machine monitor that runs small, fast microVMs.',
      'The project is about starting and managing those microVMs from Go on AWS infrastructure.',
    ],
    tags: ['Go', 'Firecracker', 'AWS'],
    thumbnail: '/thumbnails/firecracker.svg',
    repo: null as string | null,
    live: null as string | null,
  },
];
