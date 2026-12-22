import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';

const PROCESS = [
  {
    step: '01',
    title: 'Diagnose',
    desc: 'We uncover the root cause of the bottleneck, not just the symptoms.'
  },
  {
    step: '02',
    title: 'Design',
    desc: 'I map the architecture and the flow before a line of code exists.'
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Platform, integrations, and automations, shipped as one system.'
  },
  {
    step: '04',
    title: 'Operate',
    desc: 'Tested, refined, and left running without me in the loop.'
  }
];

export default function Method() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Starts complete, so the prerendered page reads fully without scripts.
  const [active, setActive] = useState(PROCESS.length - 1);
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setActive(Math.min(PROCESS.length - 1, Math.floor(v * (PROCESS.length + 0.5))))
  );

  return (
    <section id="method" ref={ref} className="band section-divider run">
      <div className="run-pin">
        <div className="shell-width">
          <div className="section-head">
            <h2 className="section-title">How the work runs</h2>
            <p className="section-copy">Four steps, every time. Nothing gets built before the problem is understood.</p>
          </div>
          <div className="run-track" aria-hidden="true">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
          <ol className="steps">
            {PROCESS.map((item, i) => (
              <li key={item.step} data-on={i <= active}>
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-2 text-[var(--soft)]">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
