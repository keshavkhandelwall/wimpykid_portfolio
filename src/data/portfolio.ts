export const portfolio = {
  name: 'Keshav',
  siteTitle: "Keshav's Portfolio",
  role: 'Learner · Engineer · Creator',
  email: 'keshavsun@gmail.com',
  location: 'Jaipur, India',
  resumeUrl: '/resume.pdf',
  social: {
    github: 'https://github.com/keshavkhandelwall',
    linkedin: 'https://linkedin.com',
    x: 'https://twitter.com',
  },
  intro: "I'm currently orchestrating experiences, building software, and playing around with code. A developer with passion for thoughtful design to create delightful products that scale.",
  diaryIntro: 'Welcome to my diaryesque portfolio! Explore my projects, skills, and the story of how I turn caffeine and bugs into functioning applications.',
  about: [
    "Hi! I'm a passionate developer and creative thinker who loves building things that actually work (most of the time). When I'm not debugging code at 2am, I'm probably sketching ideas in a notebook.",
    'A leader by heart, i love managing teams,learning new things quickly and adapting to any environment.',
    "I've worked on everything from tiny side projects to things that actually got used by real humans. Both are equally terrifying.",
  ],
  quickFacts: [
    'Based in Jaipur, India',
    'Calls himself protagonist',
    'treats leetcode like his dead wife ',
    'Known to drink too much adrak wali chai',
    'Has 18+ unfinished side projects (jk,lol)',
    'Open to cool opportunities',
  ],
} as const;

export interface Project {
  num: string;
  title: string;
  description: string;
  tags: string[];
  /** the field it belongs to, e.g. Operating Systems */
  domain?: string;
  /** a demo video shown in the project's card */
  video?: string;
  /** the live site; when there is one, the project's name opens a card linking to it */
  url?: string;
}

export const projects: Project[] = [
  { num: '01', title: 'Sledgd', description: 'Cricket commune build for the fans , of the fans and by the fans ', tags: ['React', 'Node.js', 'MongoDB', "Rest API's"] },
  { num: '02', title: 'AccessRide', description: 'Travelling made easy for disabled people', tags: ['Python', 'Django', 'PostgreSQL'] },
  {
    num: '03',
    title: 'InfraDriftGuard',
    description: 'Watches for drift between the infrastructure declared in Terraform and what is actually running on AWS. An explainable Random Forest rates each change from Low to Critical, maps it to the CIS controls it breaks, and sends alerts. It can also undo the most dangerous changes automatically, all running serverless inside the free tier.',
    domain: 'Cloud Security · Explainable ML',
    tags: ['Python', 'AWS Lambda', 'Terraform', 'scikit-learn', 'SHAP', 'Streamlit'],
    url: 'https://github.com/Somasundar-Badami/Cloud-Architecture-Project',
  },
  {
    num: '04',
    title: 'Momus',
    description: "An evolutionary adversarial framework that hunts for the workloads that make classic OS algorithms behave as badly as possible: CPU scheduling, page replacement, disk scheduling and memory allocation, each scored against a provably optimal policy. On its own it rediscovers textbook traps like the convoy effect and Belady's anomaly.",
    domain: 'Operating Systems · Evolutionary Algorithms',
    tags: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'pytest'],
    url: 'https://keshavkhandelwall.github.io/Momus/',
  },
];

// the mixtape in the corner of the diary: a Spotify embed, so no audio files are bundled
export const music = {
  label: 'The Neighbourhood',
  spotifyEmbed: 'https://open.spotify.com/embed/artist/77SW9BnxLY8rJ0RciFqkHh',
} as const;
