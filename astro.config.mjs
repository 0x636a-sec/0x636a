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
        { label: 'Start here', slug: '' },
        { label: 'About', slug: 'about' },
        {
          label: 'Infrastructure', collapsed: false,
          items: [
            { label: 'Virtualization', collapsed: true, items: [{ autogenerate: { directory: 'infrastructure/virtualization', collapsed: true } }] },
            { label: 'Operating Systems', collapsed: true, items: [{ autogenerate: { directory: 'infrastructure/operating-systems', collapsed: true } }] },
            { label: 'DNS', collapsed: true, items: [{ autogenerate: { directory: 'infrastructure/dns', collapsed: true } }] },
            { label: 'Mail', collapsed: true, items: [{ autogenerate: { directory: 'infrastructure/mail', collapsed: true } }] },
          ],
        },
        {
          label: 'Security Labs', collapsed: false,
          items: [
            { label: 'Metasploitable3', collapsed: true, items: [{ autogenerate: { directory: 'security-labs/metasploitable3', collapsed: true } }] },
            { slug: 'security-labs/security-awareness-project' },
          ],
        },
      ],
    }),
  ],
});
