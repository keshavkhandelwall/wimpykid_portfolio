// the one list of chapters: the book's contents, the routes, the tabs and the
// order of the diary page all come from here
export const chapters = [
  { id: 'hello', path: '/hello', label: 'Hello', title: "Hey, I'm Keshav", page: 1 },
  { id: 'about', path: '/about-me', label: 'About', title: 'About Me', page: 7 },
  { id: 'projects', path: '/projects', label: 'Projects', title: 'Stuff I Built', page: 23 },
  { id: 'skills', path: '/skills', label: 'Skills', title: 'Things I Know', page: 58 },
  { id: 'interests', path: '/interests', label: 'Interests', title: 'When I’m Not Coding', page: 71 },
  { id: 'contact', path: '/contact', label: 'Contact', title: 'Say Hello!', page: 89 },
] as const;

export type ChapterId = (typeof chapters)[number]['id'];
