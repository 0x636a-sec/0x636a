import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import redirects from './scripts/legacy-routes.json' with { type: 'json' };

export default defineConfig({
  site: 'https://cjacobe92.github.io',
  base: '/xti4n',
  trailingSlash: 'always',
  output: 'static',
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, '/xti4n' + to])),
  integrations: [
    starlight({
      title: 'XBook',
      description: 'A personal knowledge base for infrastructure engineering and cybersecurity.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/cjacobe92' }],
      editLink: { baseUrl: 'https://github.com/CJacobe92/xti4n/edit/main/' },
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap',
          },
        },
        {
          tag: 'script',
          content: `
            try {
              if (localStorage.getItem('starlight-theme') === null)
                localStorage.setItem('starlight-theme', 'dark');
            } catch {}
            // Align Starlight's native sidebar popover with the XBook breakpoint.
            customElements.whenDefined('sl-sidebar-pane').then(() => {
              const pane = document.getElementById('starlight__sidebar');
              if (!pane) return;
              const desktop = matchMedia('(min-width: 860px)');
              const native = matchMedia('(min-width: 50em)');
              const sync = () => {
                if (desktop.matches) {
                  if (pane.matches(':popover-open')) pane.hidePopover();
                  pane.removeAttribute('popover');
                } else if (!pane.hasAttribute('popover')) {
                  pane.setAttribute('popover', 'auto');
                }
              };
              sync();
              desktop.addEventListener('change', sync);
              native.addEventListener('change', sync);
            });
          `,
        },
      ],
      expressiveCode: {
        themes: ['starlight-dark', 'github-light'],
        styleOverrides: {
          codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
          borderRadius: '0.5rem',
        },
      },
      sidebar: [
        { label: 'Start here', slug: '' },
        { label: 'About', slug: 'about' },
        {
          label: 'Infrastructure', collapsed: true,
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
            {
              label: 'Metasploitable3', collapsed: false,
              items: [
                { slug: 'security-labs/metasploitable3', badge: { text: 'Lab', variant: 'note' } },
                { slug: 'security-labs/metasploitable3/intelligence-gathering' },
                { slug: 'security-labs/metasploitable3/vulnerability-analysis', badge: { text: 'WIP', variant: 'caution' } },
                { slug: 'security-labs/metasploitable3/proftpd-manual-shell-access-and-root-via-password-re-use', badge: { text: 'Done', variant: 'success' } },
                { slug: 'security-labs/metasploitable3/unreal-ircd-shell-access-via-metasploit-and-root-via-docker', badge: { text: 'WIP', variant: 'caution' } },
              ],
            },
            { slug: 'security-labs/security-awareness-project', badge: { text: 'WIP', variant: 'caution' } },
          ],
        },
      ],
    }),
  ],
});
