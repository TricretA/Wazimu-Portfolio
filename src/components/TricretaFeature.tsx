import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { tricreta } from '../data/tricreta';
import { pathFor, routeLink } from '../lib/route';
import { useFadeUp } from '../lib/useFadeUp';
import TricretaSocials from './TricretaSocials';

/** The main project, set apart from the grid: never filtered, never counted. */
export default function TricretaFeature() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  return (
    <article ref={ref} className="tc-feature mt-10" aria-label="Tricreta, my startup">
      <div data-fade className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7">
        <span className="mono-tag">My startup · Founder · Main project</span>
        <span className="tc-status">{tricreta.status}</span>
      </div>

      <a {...routeLink(pathFor.tricreta())} data-fade className="block overflow-hidden" style={{ '--d': '80ms' } as object}>
        <img
          src={tricreta.image}
          alt="Tricreta: design once, render everywhere. Posters, videos and PDFs, automated."
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="tc-banner"
        />
      </a>

      <div data-fade className="px-5 pt-6 text-center sm:px-10" style={{ '--d': '160ms' } as object}>
        <h3 className="text-[clamp(1.35rem,3.2vw,2rem)] font-semibold tracking-tight">
          {tricreta.tagline}
        </h3>
        <p className="mx-auto mt-3 max-w-[62ch] text-[0.95rem] leading-relaxed text-[var(--soft)]">
          {tricreta.summary}
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a {...routeLink(pathFor.tricreta())} className="primary-button w-full sm:w-auto">
            Explore Tricreta <ArrowRight className="h-4 w-4" />
          </a>
          <a href={tricreta.url} target="_blank" rel="noopener noreferrer" className="secondary-button w-full sm:w-auto">
            tricreta.com <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div data-fade className="flex justify-center px-5 py-6" style={{ '--d': '240ms' } as object}>
        <TricretaSocials />
      </div>
    </article>
  );
}
