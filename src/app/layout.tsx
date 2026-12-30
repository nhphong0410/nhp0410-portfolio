import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/common/header';
import { Geist } from 'next/font/google';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Nguyen Hong Phong - Portfolio',
  description:
    'Frontend Developer specializing in React, Next.js, and TypeScript. Explore my portfolio to see my projects and skills.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={cn('font-sans', geist.variable)}>
      <body className="bg-neutral-50 text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <Header />
        {children}
      </body>
    </html>
  );
}
