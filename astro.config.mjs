import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import redirects from './scripts/legacy-routes.json' with {type: 'json'};

export default defineConfig({
  site: 'https://cjacobe92.github.io',
  base: '/xti4n',
  trailingSlash: 'always',
  output: 'static',
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, "/xti4n" + to])),
  integrations: [
    starlight({
      title: 'XBook',
      description: 'A personal knowledge base for infrastructure engineering and cybersecurity.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/CJacobe92/xti4n' }],
      editLink: { baseUrl: 'https://github.com/CJacobe92/xti4n/edit/main/' },
      customCss: ['./src/styles/xbook.css'],
      sidebar: [
        { label: 'Overview', items: [{ label: 'Home', slug: '' }, { label: 'About', slug: 'about' }] },
        { label: 'Infrastructure', items: [{ autogenerate: { directory: 'infrastructure' } }] },
        { label: 'Security Lab Notes', items: [{ autogenerate: { directory: 'lab-notes' } }] },
      ],
    }),
  ],
});
