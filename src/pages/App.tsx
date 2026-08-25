import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Sections from '../components/Sections';
import Booking from '../components/Booking';
import FacebookFeed from '../components/FacebookFeed';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#111111] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex flex-col flex-1 min-w-0 overflow-x-hidden">
        <Hero />
        <About />
        <Sections />
        <Booking />
        <FacebookFeed />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
