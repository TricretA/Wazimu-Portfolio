import { useRef } from 'react';
import { tricreta } from '../data/tricreta';
import { pathFor, routeLink } from '../lib/route';
import { useFadeUp } from '../lib/useFadeUp';
import TricretaSocials from './TricretaSocials';

/** The main project, set apart from the grid: never filtered, never counted. */
export default function TricretaFeature() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} className="band section-band section-divider" aria-label="Tricreta, my startup">
      <div className="shell-width grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div data-fade>
          <h2 className="section-title">{tricreta.tagline}</h2>
          <p className="section-copy">{tricreta.summary}</p>
          <p className="mt-5">
            My own startup, where I am founder. <span className="tc-status">{tricreta.status}.</span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a {...routeLink(pathFor.tricreta())} className="secondary-button">Explore Tricreta</a>
            <a href={tricreta.url} target="_blank" rel="noopener noreferrer" className="secondary-button">tricreta.com</a>
          </div>
          <div className="mt-7"><TricretaSocials /></div>
        </div>
        <a {...routeLink(pathFor.tricreta())} data-fade className="block">
          <img src={tricreta.image} alt="Tricreta: design once, render everywhere. Posters, videos and PDFs, automated." width={1200} height={630} loading="lazy" decoding="async" className="tc-banner" />
        </a>
      </div>
    </section>
  );
}
