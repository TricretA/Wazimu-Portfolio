import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { tricreta } from '../data/tricreta';
import { site } from '../data/site';
import { pathFor } from '../lib/route';
import { useFadeUp } from '../lib/useFadeUp';
import PageShell from './PageShell';
import TricretaSocials from './TricretaSocials';

const editors = [
  { name: 'Poster editor', text: 'Layers for text, pictures and shapes. Mark any layer dynamic and its name becomes the API field. Resize one design to square, story, Open Graph, Pinterest, X card and A4 or A5 print.' },
  { name: 'Video editor', text: 'Short video ads with motion presets, transitions and word-by-word auto-captions.' },
  { name: 'PDF editor', text: 'Multi-page, print-ready PDFs with CMYK support, for brochures, certificates and invoices.' }
];

const automation = [
  { name: 'REST API', text: 'Send values, get back a finished image, video or PDF.' },
  { name: 'Image links', text: 'A signed URL that returns a render, ready to drop into an email or a web page.' },
  { name: 'Zapier, n8n and Make', text: 'Render as one step inside a workflow you already run.' },
  { name: 'AI agents (MCP)', text: 'Assistants such as Claude can build templates and render files.' },
  { name: 'Webhooks and SDK', text: 'Signed webhooks when a render finishes, and a JavaScript SDK.' },
  { name: 'Bulk generation', text: 'Turn a list into hundreds of on-brand files in one run.' }
];

const build = [
  { name: 'Monorepo', text: 'TypeScript and pnpm workspaces.' },
  { name: 'Studio', text: 'Next.js editor and dashboard.' },
  { name: 'API', text: 'Fastify, with PostgreSQL behind it.' },
  { name: 'Workers', text: 'Separate image, video, PDF and caption workers fed by a job queue.' },
  { name: 'One renderer', text: 'The same code draws the editor preview and the final file, so what you see is what you get.' },
  { name: 'Safety', text: 'SSRF guard, SVG sanitiser, scoped API tokens and rate limits.' }
];

const gallery = [
  { file: 'restaurant-offer', label: 'Restaurant offer' },
  { file: 'realestate-villa', label: 'Property listing' },
  { file: 'events-speaker', label: 'Event speaker card' },
  { file: 'shop-sale', label: 'Shop sale' },
  { file: 'school-certificate-1', label: 'School certificate' },
  { file: 'agency-invoice-1', label: 'Invoice' }
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-fade className="mt-16 first:mt-0">
      <h2 className="text-[1.35rem] font-semibold tracking-tight">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Grid({ items }: { items: { name: string; text: string }[] }) {
  return (
    <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.name} className="tc-tile">
          <h3 className="text-[0.95rem] font-semibold">{item.name}</h3>
          <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--muted)]">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function TricretaPage() {
  const ref = useRef<HTMLDivElement>(null);
  useFadeUp(ref);

  return (
    <PageShell
      crumbs={[{ label: 'Home', path: pathFor.home() }, { label: tricreta.name }]}
      meta={<span className="mono-tag">My startup · {tricreta.status}</span>}
      title="Tricreta: design once, render everywhere"
      lede={`${tricreta.summary} I am ${site.name}, its founder.`}
      banner={
        <img src={tricreta.image} alt="Tricreta brand banner" width={1200} height={630} className="tc-banner" />
      }
    >
      <div ref={ref} className="tc-page">
        <div className="flex flex-wrap items-center gap-3">
          {tricreta.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={index < 2 ? 'primary-button' : 'secondary-button'}
            >
              {link.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
          <TricretaSocials />
        </div>

        <Section title="The problem">
          <p className="tc-text">
            Every brand needs more content than a team can make by hand: the same poster in six
            sizes, a video ad for every offer, a PDF for every customer, every week. People copy a
            design, retype the text, resize, export and repeat. It is slow, easy to get wrong, and
            it does not scale.
          </p>
        </Section>

        <Section title="How Tricreta answers it">
          <Grid
            items={[
              { name: '1. Create', text: 'Design the template once and mark the parts that change.' },
              { name: '2. Automate', text: 'Fill those parts by hand, from a list, through the API or with an AI agent.' },
              { name: '3. Scale', text: 'Get hundreds of finished images, videos and PDFs, on brand, in every size.' },
              { name: 'Template library', text: '40 designs across 15 categories to start from.' }
            ]}
          />
        </Section>

        <Section title="Watch it work">
          <video controls preload="none" playsInline poster="/tricreta/ad-poster.jpg" className="w-full rounded-2xl border border-[var(--line-soft)]">
            <source src="/tricreta/ad.mp4" type="video/mp4" />
          </video>
        </Section>

        <Section title="Three editors">
          <Grid items={editors} />
        </Section>

        <Section title="Made with Tricreta">
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3">
            {gallery.map((shot) => (
              <li key={shot.file}>
                <img
                  src={`/tricreta/${shot.file}.webp`}
                  alt={`Sample rendered with Tricreta: ${shot.label}`}
                  loading="lazy"
                  decoding="async"
                  width={1080}
                  height={1350}
                  className="tc-shot"
                />
                <p className="mono-tag mt-2">{shot.label}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Automation">
          <Grid items={automation} />
        </Section>

        <Section title="How it is built">
          <Grid items={build} />
        </Section>

        <Section title="Where it stands">
          <p className="tc-text">
            Tricreta is still being improved and the waitlist is open. Join it to hear when access
            opens up.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="https://tricreta.com/waitlist" target="_blank" rel="noopener noreferrer" className="primary-button">
              Join the waitlist <ArrowUpRight className="h-4 w-4" />
            </a>
            <TricretaSocials />
          </div>
        </Section>
      </div>
    </PageShell>
  );
}
