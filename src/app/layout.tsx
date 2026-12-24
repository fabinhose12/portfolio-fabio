import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
  title: 'Portfólio - Fabio Echenique',
  description: 'Portfólio de Engenharia de Software e Desenvolvimento Full Stack',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body className="font-sans text-[17px] leading-[1.6] antialiased">
        {children}
      </body>
    </html>
  );
}
