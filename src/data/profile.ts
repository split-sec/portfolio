// All the text on the site lives here. Edit this file to update the page.

export const profile = {
  name: 'Shyam Venkatesh',
  initials: 'SV',
  // Your live address, e.g. 'https://portfolio.example.workers.dev'. Sharing previews need it.
  siteUrl: 'https://shyamvenkatesh.in',
  // A copy of your résumé without the phone number, in public/.
  resume: '/Shyam-Venkatesh-Resume.pdf',
  jobTitle: 'Software Engineer',
  employer: 'Paperflite Marketing Technologies',
  photo: '/profile.jpg' as string | null,
  headline: 'Software engineer building scalable backends and web apps',
  about: [
    'I am a software engineer with 4 years of experience building production web applications and backend services with Python, Django, React, TypeScript, Java, Spring Boot and AWS.',
    'I like designing REST APIs, breaking monoliths into microservices, and building asynchronous systems that recover well when things fail.',
  ],
  outsideWork: [
    'On weekends I play cricket, working on my skills so I can play more white-ball and red-ball matches, and I also play badminton, table tennis, volleyball and football. I love cooking and am improving my kitchen and my repertoire of recipes. Anime led me to learn Japanese, and you will always find me with an earphone on, because I love music.',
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
  // `details` shows in the pop-up. Set `inProgress` to false once a project works.
  // To use a screenshot, put it in public/thumbnails/ and change `thumbnail`.
  {
    title: 'Multi-ratio video reframing',
    description: 'Turning 16:9 video into vertical, portrait and square crops that follow the action.',
    details: [
      'Inspired by how Netflix resizes its footage for mobile feeds and marketing. A plain centre crop loses people who move off-centre.',
      'The plan: split a video into shots, find what matters in each one using faces and visual saliency, then move the crop window smoothly to produce 9:16, 4:5 and 1:1 versions.',
    ],
    tags: ['Computer vision', 'Video', 'System design'],
    thumbnail: '/thumbnails/netflix.svg',
    repo: 'https://github.com/split-sec/video-reframing' as string | null,
    live: null as string | null,
    inProgress: true,
  },
  {
    title: 'API rate limiter',
    description: 'Limiting how many requests a client can make, consistently across several servers.',
    details: [
      'A rate limiter protects a service by capping how many requests each client can send. Counting them gets harder when several servers share the traffic.',
      'The plan: compare fixed window, sliding window and token bucket algorithms, keep shared state in Redis with atomic Lua scripts, and reply with 429 and Retry-After when a client is over the limit.',
    ],
    tags: ['System design', 'Backend', 'Redis'],
    thumbnail: '/thumbnails/rate-limiter.svg',
    repo: 'https://github.com/split-sec/rate-limiter' as string | null,
    live: null as string | null,
    inProgress: true,
  },
  {
    title: 'Firecracker with Go on AWS',
    description: 'Running lightweight Firecracker microVMs on AWS, controlled from Go.',
    details: [
      'Firecracker is an open source virtual machine monitor that runs small, fast microVMs. The starting point is Alex Ellis’s lab, which builds one from a container image.',
      'The plan: build a root filesystem from a container, boot it with networking, manage the microVMs from Go on AWS, and try snapshot and restore.',
    ],
    tags: ['Go', 'Firecracker', 'AWS'],
    thumbnail: '/thumbnails/firecracker.svg',
    repo: 'https://github.com/split-sec/firecracker-go' as string | null,
    live: null as string | null,
    inProgress: true,
  },
];
