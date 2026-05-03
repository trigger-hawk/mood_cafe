import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Booking from '@/components/Booking';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Menu />
      <Gallery />
      <Booking />
    </main>
  );
}
