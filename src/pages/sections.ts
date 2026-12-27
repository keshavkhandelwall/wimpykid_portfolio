import type { ComponentType } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Interests from '../components/Interests';
import Contact from '../components/Contact';
import { chapters } from '../data/chapters';
import type { ChapterId } from '../data/chapters';

// what each chapter shows; TypeScript complains if a chapter has no entry here
const content: Record<ChapterId, ComponentType> = {
  hello: Hero,
  about: About,
  projects: Projects,
  skills: Skills,
  interests: Interests,
  contact: Contact,
};

// one long diary page; each chapter path scrolls to its section
export const sections = chapters.map((chapter) => ({ ...chapter, Content: content[chapter.id] }));
