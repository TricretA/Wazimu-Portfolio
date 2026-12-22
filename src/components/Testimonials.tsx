import { motion, useReducedMotion } from 'motion/react';
import {
  testimonials,
  displayName,
  displayMeta,
  initials,
  type Testimonial
} from '../data/testimonials';
import { findProblem } from '../data/problems';
import { requestOpenProblem } from '../lib/openProblem';

function Avatar({ item }: { item: Testimonial }) {
  if (item.photo) {
    return (
      <img
        src={item.photo}
        alt={displayName(item)}
        loading="lazy"
        className="h-16 w-16 rounded-full border border-[var(--line)] object-cover"
      />
    );
  }

  // No photo on file — a glyph if one fits the client, otherwise an initials
  // disc. Either keeps the row deliberate instead of leaving a hole.
  const Icon = item.icon;

  return (
    <span
      aria-hidden="true"
      className="grid h-16 w-16 place-items-center rounded-full border border-[var(--line)] bg-[var(--bg-3)] font-mono text-base font-semibold text-[var(--soft)]"
    >
      {Icon ? <Icon className="h-7 w-7 text-[var(--soft)]" /> : initials(item)}
    </span>
  );
}

function Card({ item }: { item: Testimonial }) {
  const project = findProblem(item.projectSlug);
  const meta = displayMeta(item);

  return (
    <figure className="glass-card m-0 flex flex-col p-7">
      <blockquote className="m-0 mb-5 text-[1.05rem] text-[var(--text)]">
        “{item.quote}”
      </blockquote>

      <div className="mt-auto flex items-center gap-4">
        <Avatar item={item} />
        <div className="min-w-0">
          <div className="font-semibold">{displayName(item)}</div>
          {meta && <div className="text-sm text-[var(--muted)]">{meta}</div>}
        </div>
      </div>

      {project && (
        <button
          onClick={() => requestOpenProblem(project.slug)}
          className="text-link mt-4 inline-flex min-h-11 max-w-full items-center self-start whitespace-nowrap text-sm"
        >
          <span className="truncate">{project.title}</span>
        </button>
      )}
    </figure>
  );
}

export default function Testimonials() {
  const reduce = useReducedMotion();
  
  return (
    <section id="clients" className="section-band section-divider relative">
      <div className="shell-width">
        <motion.div
          initial={{ y: reduce ? 0 : 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-head"
        >
          <h2 className="section-title">What changed for them</h2>
        </motion.div>
      </div>

      <div tabIndex={0} aria-label="Client quotes" className="scroll-row custom-scrollbar mt-12">
        {testimonials.map((item) => (
          <Card key={item.projectSlug} item={item} />
        ))}
      </div>
    </section>
  );
}
