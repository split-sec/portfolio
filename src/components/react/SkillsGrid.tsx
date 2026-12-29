import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  siPython, siOpenjdk, siTypescript, siDjango, siSpringboot, siNodedotjs, siReact,
  siNextdotjs, siDocker, siPostgresql, siMongodb, siRedis, siModelcontextprotocol, siGo, siLangchain,
  type SimpleIcon,
} from 'simple-icons';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// simple-icons has no AWS logo, so it gets a generic cloud.
const cloud = 'M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z';

// The headline skills only, grouped to be read at a glance.
const groups: { title: string; skills: [name: string, icon: SimpleIcon | null][] }[] = [
  { title: 'Languages', skills: [['Python', siPython], ['Go', siGo], ['Java', siOpenjdk], ['TypeScript', siTypescript]] },
  { title: 'Backend', skills: [['Django', siDjango], ['Spring Boot', siSpringboot], ['Node.js', siNodedotjs]] },
  { title: 'Frontend', skills: [['React', siReact], ['Next.js', siNextdotjs]] },
  { title: 'Data', skills: [['PostgreSQL', siPostgresql], ['MongoDB', siMongodb], ['Redis', siRedis]] },
  { title: 'Cloud and AI', skills: [['AWS', null], ['Docker', siDocker], ['MCP', siModelcontextprotocol], ['LangChain', siLangchain]] },
];

// Very dark or very light brand colours vanish on one theme, so those follow the text colour.
function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const light = 0.299 * r + 0.587 * g + 0.114 * b;
  return light < 70 || light > 200 ? 'currentColor' : `#${hex}`;
}

function Icon({ icon }: { icon: SimpleIcon | null }) {
  if (!icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d={cloud} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={brandColor(icon.hex)}>
      <path d={icon.path} />
    </svg>
  );
}

export default function SkillsGrid() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.current!.querySelectorAll('li'), {
        opacity: 0, scale: 0.8, y: 12, duration: 0.45, stagger: 0.04, ease: 'back.out(1.6)',
        clearProps: 'all',
        scrollTrigger: { trigger: root.current, start: 'top 90%', once: true },
      });
    });
  }, { scope: root });

  return (
    <div ref={root}>
      {groups.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skills">
            {group.skills.map(([name, icon]) => (
              <li key={name}>
                <Icon icon={icon} />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
