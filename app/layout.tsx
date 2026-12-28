import type { Metadata } from 'next';
import './globals.css';
import { Theme } from '@radix-ui/themes';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import { DarkmodeProvider } from '@/store/DarkmodeProvider';
import VisitorTracker from '@/components/VisitorTracker';
import '@radix-ui/themes/styles.css';

export const metadata: Metadata = {
  // metadataBase: new URL('https://satishydv.tech'),
  title: 'Faijal Khan | Full Stack Developer',
  icons: {
    // icon: '/company/favicon.ico',
  },
  description: 'Full Stack Developer building products with React, Next.js, TypeScript and Node.js. Remote-first, open to roles in India and the Gulf.',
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
    title: 'Faijal Khan Portfolio',
    description: 'Portfolio of Faijal Khan, a Fullstack Engineer',
    // url: 'https://satishydv.tech/',
    siteName: 'Faijal Khan',
    images: [
      {
        url: '/og-image.png',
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
    description: 'Portfolio of Faijal Khan',
    images: {
      url: '/og-image.png',
      type: 'image/png',
    },
  },

  appLinks: {
    web: {
      // url: new URL('https://satishydv.tech/'),
    },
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
