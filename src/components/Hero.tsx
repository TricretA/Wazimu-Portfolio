import HeroFlow from './HeroFlow';
import { site } from '../data/site';
import { problemCount } from '../data/problems';

export default function Hero() {
  return (
    <section id="top" className="shell-width hero">
      <div>
        <h1 className="display-title">
          {['Automation &', 'AI systems for', 'African businesses'].map((line, i) => (
            <span key={line} className="line">
              <span style={{ animationDelay: `${i * 110}ms` }}>{line} </span>
            </span>
          ))}
        </h1>
        <p className="section-copy !mt-6 !text-[1.2rem]">
          WhatsApp Business API automations, M-Pesa integrations, n8n workflows and AI agents
          that remove the manual steps slowing you down.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="primary-button">
            Let&apos;s talk
          </a>
          <a href="#index" className="secondary-button">
            See {problemCount} solved problems
          </a>
        </div>
        <p className="mt-10 max-w-[52ch] border-t border-[var(--line-soft)] pt-5 text-[var(--muted)]">
          <strong className="font-semibold text-[var(--text)]">{site.name}</strong>, {site.jobTitle},
          based in {site.location.country} and working remotely worldwide.
        </p>
      </div>
      <div className="hero-stage">
  <figure className="hero-figure">
        <img src="/portrait.webp" alt={site.name} width={1024} height={1280} fetchPriority="high" />
      </figure>
        <HeroFlow />
      </div>
    </section>
  );
}
