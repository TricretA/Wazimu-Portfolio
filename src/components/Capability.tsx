import { motion, useReducedMotion } from 'motion/react';
import { services, type StackItem } from '../data/services';
import { pathFor, routeLink } from '../lib/route';

function StackChip({ item }: { item: StackItem }) {
  return (
    <span
      className={`stack-chip${item.wide ? ' stack-chip--wide' : ''}`}
      data-name={item.name}
      tabIndex={0}
      role="img"
      aria-label={item.name}
    >
      <img src={item.icon} alt="" loading="lazy" aria-hidden="true" />
    </span>
  );
}

export default function Capability() {
  const reduce = useReducedMotion();

  return (
    <section id="capability" className="section-band section-divider relative">
      <div className="shell-width">
        <motion.div
          initial={{ y: reduce ? 0 : 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-head"
        >
          <h2 className="section-title">What I build — and what it fixes</h2>
          <p className="section-copy">
            Scope decides price, so there are no numbers here. Tell me what is broken and
            you get a fixed figure in writing, not a bracket.
          </p>
          {/* A real link, not an anchor: it is how a crawler reaches the six
              service pages, and how a reader gets the detail behind a card. */}
          <a
            {...routeLink(pathFor.serviceIndex())}
            className="text-link justify-self-start"
          >
            Every service in detail
          </a>
        </motion.div>

        <ul className="rows">
          {services.map((service) => (
            <li key={service.title}>
              <div>
                <h3 className="text-2xl">
                  <a {...routeLink(pathFor.service(service.slug))} className="hover:text-[var(--amber)]">{service.title}</a>
                </h3>
                <p className="mt-2 text-[var(--amber)]">Solves {service.solves.join(', ').toLowerCase()}.</p>
              </div>
              <div>
                <p className="m-0 max-w-[62ch] text-[var(--soft)]">{service.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.stack.map((item) => (
                    <StackChip key={item.name} item={item} />
                  ))}
                </div>
                {service.slug === 'software-development' && (
                  <a href="#credentials" className="text-link mt-4 inline-block text-sm">
                    Google Play Academy Ignite, completed
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
