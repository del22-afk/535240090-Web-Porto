import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import { Poppins } from 'next/font/google'; 
import Navbar from '../components/Navbar';
import BootstrapClient from '../components/BootstrapClient';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Portofolio [Nama Anda]',
  description: 'Portofolio Web Developer - One Page',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-bs-theme="dark" className={poppins.className}>
      <body>
        <Navbar />
        <main>
          {children}
        </main>
        <BootstrapClient />
      </body>
    </html>
  );
}