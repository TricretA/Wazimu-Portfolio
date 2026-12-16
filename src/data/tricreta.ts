/** The founder's own product. Kept apart from `problems.ts`: it is not client work. */
export const tricreta = {
  name: 'Tricreta',
  url: 'https://tricreta.com',
  tagline: 'Create. Automate. Scale.',
  oneLiner: 'Show an AI one example. Get 500 posters, certificates or invoices.',
  summary:
    'Tricreta is a design-automation platform: design a template once, then render posters, videos and PDFs from data, by hand or through an API.',
  status: 'Waitlist open',
  image: '/tricreta/banner.webp',
  ogImage: '/tricreta/og.png',
  links: [
    { label: 'Website', href: 'https://tricreta.com' },
    { label: 'Join the waitlist', href: 'https://tricreta.com/waitlist' },
    { label: 'Open the app', href: 'https://app.tricreta.com' },
    { label: 'Documentation', href: 'https://docs.tricreta.com' },
    { label: 'GitHub', href: 'https://github.com/TricretA/tricid' }
  ],
  socials: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597306672136' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/tricreta_app/' },
    { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@tricreta_app' },
    { id: 'x', label: 'X', href: 'https://x.com/tricreta_app' }
  ]
} as const;

