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
  return (
    <section id="method" className="band section-band section-divider">
      <div className="shell-width">
        <div className="section-head">
          <h2 className="section-title">How the work runs</h2>
          <p className="section-copy">Four steps, every time. Nothing gets built before the problem is understood.</p>
        </div>
        <ol className="steps">
          {PROCESS.map((item) => (
            <li key={item.step}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-2 text-[var(--soft)]">{item.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
