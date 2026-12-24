import type { Metadata } from 'next';
import { Montserrat, Poppins } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://fabioechenique.com'),
  // O <title> da aba fica no Navbar, porque muda com o idioma.
  description: 'Portfólio de Engenharia de Software e Desenvolvimento Full Stack',
  openGraph: {
    title: 'Portfólio - Fabio Echenique',
    description: 'Portfólio de Engenharia de Software e Desenvolvimento Full Stack',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${poppins.variable}`}>
      <body className="font-sans text-[17px] leading-[1.7] antialiased">
        {children}
      </body>
    </html>
  );
}
