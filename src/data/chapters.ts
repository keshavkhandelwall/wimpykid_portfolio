export interface Chapter {
  path: string;
  title: string;
  page: number;
  day: string;
  doodle: string;
}

export const chapters: Chapter[] = [
  { path: '/hello', title: "Hey, I'm Keshav", page: 1, day: 'Monday', doodle: '👋' },
  { path: '/about-me', title: 'About Me', page: 7, day: 'Tuesday', doodle: '✏️' },
  { path: '/projects', title: 'Stuff I Built', page: 23, day: 'Wednesday', doodle: '🛠️' },
  { path: '/skills', title: 'Things I Know', page: 58, day: 'Thursday', doodle: '✅' },
  { path: '/interests', title: 'When I’m Not Coding', page: 71, day: 'Friday', doodle: '☕' },
  { path: '/contact', title: 'Say Hello!', page: 89, day: 'Saturday', doodle: '✉️' },
];
