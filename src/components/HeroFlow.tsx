import { useState, type CSSProperties } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { CheckCircle2, Send } from 'lucide-react';

/** An illustration of one automation, labelled as an example: no real client data. */
const steps = [
  { Icon: FaWhatsapp, title: 'Order arrives on WhatsApp', note: 'No one has to be online' },
  { Icon: CheckCircle2, title: 'M-Pesa payment confirmed', note: 'Matched to the order' },
  { Icon: Send, title: 'Receipt sent, sheet updated', note: 'Nothing retyped' }
];

export default function HeroFlow() {
  const [run, setRun] = useState(0);
  return (
    <div className="flow">
      <ol key={run} aria-label="Example automation">
        {steps.map(({ Icon, title, note }, i) => (
          <li key={title} style={{ '--i': i } as CSSProperties}>
            <Icon aria-hidden="true" />
            <span>
              <strong>{title}</strong>
              <small>{note}</small>
            </span>
          </li>
        ))}
      </ol>
      <p>
        Example flow
        <button type="button" onClick={() => setRun(run + 1)}>Replay</button>
      </p>
    </div>
  );
}
