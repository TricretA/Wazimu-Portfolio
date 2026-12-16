import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter } from 'react-icons/fa6';
import { tricreta } from '../data/tricreta';

const icons = { facebook: FaFacebookF, instagram: FaInstagram, tiktok: FaTiktok, x: FaXTwitter };

export default function TricretaSocials() {
  return (
    <ul className="m-0 flex list-none items-center gap-2 p-0" aria-label="Tricreta on social media">
      {tricreta.socials.map((social) => {
        const Icon = icons[social.id];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Tricreta on ${social.label}`}
              className="tc-social"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
