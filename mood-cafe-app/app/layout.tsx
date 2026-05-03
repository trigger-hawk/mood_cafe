import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import Cart from '@/components/Cart';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Mood Cafe | Specialty Coffee & Pastries',
  description: 'Experience the craft philosophy of Mood Cafe. Specialty coffee, exquisite pastries, and a warm atmosphere in Dushanbe.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-bg-light text-bg-dark" suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
        <ChatWidget />
        <Cart />
      </body>
    </html>
  );
}
