import { useEffect, useRef, useState } from 'react';
import { Lightbulb } from './doodles/Doodles';

const skills = [
  'Python', 'C/C++', 'Java', 'JavaScript', 'TypeScript',
  'REST APIs', 'MongoDB', 'Node.js', 'Express.js',
  'Data Structures & Algorithms', 'AI & Data Analytics',
  'Machine Learning Fundamentals', 'Data and Trend Analysis', 'JVM',
  'GoLang', 'Spring Boot', 'Firebase', 'Kong API Gateway',
  'Strategic Planning', 'Leadership', 'Brand Development',
  'Kubernetes', 'RabbitMQ', 'Marketing & Outreach',
  'Team Collaboration', 'Product Management',
  'Client Orientation and Coordination',
];

// a slightly wobbly hand-drawn box, ticked once the list scrolls into view
function CheckBox() {
  return (
    <svg className="check-box" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.4 3.8 C9 3.2 15 3.6 20.3 3.3 C20.7 9 20.4 15 20.8 20.6 C15 20.9 9 20.4 3.2 20.7 C3.6 15 3.1 9 3.4 3.8Z" strokeWidth={1.6} />
      <path className="check-tick" d="M6.5 12.5 L10.5 16.5 L19 6.5" strokeWidth={2.4} pathLength={1} />
    </svg>
  );
}

export default function Skills() {
  const [ticked, setTicked] = useState(false);
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTicked(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Lightbulb />
      <h2 className="entry-title">Things I Know</h2>

      <p>Stuff I know, or at least know enough about to be dangerous:</p>

      <ul ref={ref} className={`checklist${ticked ? ' is-ticked' : ''}`}>
        {skills.map((skill, i) => (
          <li key={skill} style={{ ['--i' as string]: i }}>
            <CheckBox />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
