import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Linkedin, Twitter, Instagram, Mail, FileText, Menu } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { site } from '../data/site';
import { pathFor, routeLink } from '../lib/route';

interface Props {
  onOpenAbout: () => void;
}

/**
 * `brand` is each platform's own colour, shown on hover. Instagram and Gmail
 * are multicolour marks, so each uses the hue its logo leads with — a gradient
 * would not read at this size.
 */
const socialLinks = [
  { href: site.whatsapp, label: 'WhatsApp', Icon: FaWhatsapp, brand: 'var(--brand-whatsapp)' },
  { href: `mailto:${site.email}`, label: 'Email', Icon: Mail, brand: 'var(--brand-mail)' },
  { href: site.socials.linkedin, label: 'LinkedIn', Icon: Linkedin, brand: 'var(--brand-linkedin)' },
  { href: site.socials.x, label: 'X', Icon: Twitter, brand: 'var(--brand-x)' },
  { href: site.socials.instagram, label: 'Instagram', Icon: Instagram, brand: 'var(--brand-instagram)' }
];

export default function SiteHeader({ onOpenAbout }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Kebab menu: dismiss on outside click or Escape — standard popover manners.
  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const links = [
    { label: 'Work', path: pathFor.workIndex() },
    { label: 'Services', path: pathFor.serviceIndex() },
    { label: 'Insights', path: pathFor.insightIndex() },
    { label: 'Contact', path: pathFor.contact() }
  ];
  const socials = (size: string) =>
    socialLinks.map(({ href, label, Icon, brand }) => (
      <a
        key={label}
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel="noopener noreferrer"
        aria-label={label}
        className="social-icon"
        style={{ '--brand': brand } as CSSProperties}
      >
        <Icon className={size} />
      </a>
    ));

  return (
    <header className="site-nav">
      <div className="shell-width flex min-h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label={`${site.name}, back to top`}>
          <img src="/logo.webp" alt="" width={40} height={40} className="h-10 w-10 flex-shrink-0 rounded-full object-cover" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-semibold">{site.name}</span>
            <span className="block text-sm text-[var(--muted)]">{site.workName}</span>
          </span>
        </a>

        <div className="flex items-center gap-6">
          <nav aria-label="Sections" className="hidden items-center gap-6 lg:flex">
            {links.map((item) => (
              <a key={item.path} {...routeLink(item.path)} className="nav-link">{item.label}</a>
            ))}
            <button type="button" onClick={onOpenAbout} className="nav-link">About</button>
            <a href={site.cvUrl} target="_blank" rel="noopener noreferrer" className="nav-link">CV</a>
          </nav>
          <a href={site.phoneHref} className="nav-link hidden tabular-nums xl:inline-flex">{site.phone}</a>

          <div className="relative lg:hidden" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              className="secondary-button !px-3"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            {menuOpen && (
              <div className="glass-panel absolute right-0 top-[calc(100%+0.6rem)] flex w-64 flex-col p-3">
                {links.map((item) => (
                  <a key={item.path} {...routeLink(item.path)} className="nav-link px-2">{item.label}</a>
                ))}
                <button type="button" onClick={() => { setMenuOpen(false); onOpenAbout(); }} className="nav-link px-2 text-left">About</button>
                <a href={site.cvUrl} target="_blank" rel="noopener noreferrer" className="nav-link px-2">CV</a>
                <a href={site.phoneHref} className="nav-link px-2">{site.phone}</a>
                <div className="mt-2 flex justify-between border-t border-[var(--line-soft)] pt-2">{socials('h-5 w-5')}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
