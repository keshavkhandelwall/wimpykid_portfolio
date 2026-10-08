import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Interests from '../components/Interests';
import Contact from '../components/Contact';

// one long diary page; each old chapter path now scrolls to its section
export const sections = [
  { id: 'hello', path: '/hello', label: 'Hello', Content: Hero },
  { id: 'about', path: '/about-me', label: 'About', Content: About },
  { id: 'projects', path: '/projects', label: 'Projects', Content: Projects },
  { id: 'skills', path: '/skills', label: 'Skills', Content: Skills },
  { id: 'interests', path: '/interests', label: 'Interests', Content: Interests },
  { id: 'contact', path: '/contact', label: 'Contact', Content: Contact },
];
