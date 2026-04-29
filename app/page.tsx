import TopBar from '@/components/TopBar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Order from '@/components/Order';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';

export default function Home() {
  return (
    <>
      <TopBar />
      <Nav />
      <Hero />
      <About />
      <Menu />
      <Order />
      <Gallery />
      <Reviews />
      <Location />
      <Footer />
      <MobileBar />
    </>
  );
}
