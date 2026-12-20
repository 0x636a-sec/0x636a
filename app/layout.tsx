import type { Metadata } from 'next';
import { Provider } from '@/components/provider';
import './global.css';

export const metadata: Metadata = {
  title: {
    default: 'Xtian XBook',
    template: '%s | Xtian XBook',
  },
  description: 'Homelab configuration, security learning, and authorized lab documentation.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
