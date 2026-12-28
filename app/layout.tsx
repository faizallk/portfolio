import type { Metadata } from 'next';
import './globals.css';
import { Theme } from '@radix-ui/themes';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import { DarkmodeProvider } from '@/store/DarkmodeProvider';
import VisitorTracker from '@/components/VisitorTracker';
import '@radix-ui/themes/styles.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://faizallk.live'),
  alternates: { canonical: '/' },
  title: 'Faijal Khan | Node.js Full Stack Developer',
  icons: {
    // icon: '/company/favicon.ico',
  },
  description: 'Node.js-focused Full Stack Developer building production web platforms with React, Next.js and TypeScript. Available for opportunities — Remote, Hybrid and On-site in India and the Gulf.',
  keywords: [
    'Faijal Khan',
    'Faijal Tech',
    'Faijal Dev',
    'Faijal Technology',
    'Faijal Developer',
    'Faijal Fullstack Engineer',
    'Software Engineer',
    'Software Developer',
    'Fullstack Engineer',
    'Fullstack Developer',
    'Portfolio Website',
    'Javascript',
    'Typescript',
    'React js',
    'Node js',
    'Next js',
  ],
  authors: {
    url: 'https://github.com/faizallk',
    name: 'Faijal Khan',
  },
  publisher: 'Faijal Khan',

  openGraph: {
    title: 'Faijal Khan | Node.js Full Stack Developer',
    description: 'Production platforms for hotels, billing, education and e-commerce — Node.js, React, Next.js, TypeScript.',
    url: 'https://faizallk.live/',
    siteName: 'Faijal Khan',
    images: [
      {
        url: '/fk.jpg',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    site: '@faijallk',
    creator: '@faijallk',
    title: 'Faijal Khan',
    description: 'Node.js Full Stack Developer — React, Next.js, TypeScript. Available for opportunities.',
    images: {
      url: '/fk.jpg',
      type: 'image/png',
    },
  },

  appLinks: {
    web: { url: 'https://faizallk.live/' },
  },

  category: 'Portfolio Website',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  const theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (_) {}
              })();
            `,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Faijal Khan', jobTitle: 'Full Stack Developer', url: 'https://faizallk.live', sameAs: ['https://github.com/faizallk', 'https://www.linkedin.com/in/faijal-khan-dev/', 'https://x.com/faijallk'], knowsAbout: ['Node.js','React','Next.js','TypeScript','PostgreSQL','MySQL','MongoDB','Laravel'] }) }} />
      </head>
      <body className="bg-neutral-50 dark:bg-neutral-950">
        <DarkmodeProvider>
          <Theme>
            <VisitorTracker />
            <Navbar />
            {children}
            <Toaster />
          </Theme>
        </DarkmodeProvider>
      </body>
    </html>
  );
}
