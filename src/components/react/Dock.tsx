import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { siGithub } from 'simple-icons';

gsap.registerPlugin(useGSAP);

type Props = { github: string; linkedin: string; email: string };

export default function Dock({ github, linkedin, email }: Props) {
  const root = useRef<HTMLUListElement>(null);
  const { contextSafe } = useGSAP({ scope: root });

  const zoom = contextSafe((el: HTMLElement, up: boolean) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(el, { scale: up ? 1.22 : 1, y: up ? -8 : 0, duration: 0.25, ease: 'power2.out' });
  });

  const links = [
    {
      label: 'GitHub', href: github, bg: '#181717',
      icon: <svg viewBox="0 0 24 24" fill="#fff"><path d={siGithub.path} /></svg>,
    },
    {
      label: 'LinkedIn', href: linkedin, bg: '#0a66c2',
      icon: <svg viewBox="0 0 24 24"><text x="12" y="18" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">in</text></svg>,
    },
    {
      label: 'Email', href: `mailto:${email}`, bg: '#1a84f0',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 6h18v12H3zM3 7l9 7 9-7" /></svg>,
    },
  ];

  return (
    <ul className="dock" ref={root}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            aria-label={link.label}
            title={link.label}
            style={{ background: link.bg }}
            {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            onPointerEnter={(e) => zoom(e.currentTarget, true)}
            onPointerLeave={(e) => zoom(e.currentTarget, false)}
            onFocus={(e) => zoom(e.currentTarget, true)}
            onBlur={(e) => zoom(e.currentTarget, false)}
          >
            {link.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
