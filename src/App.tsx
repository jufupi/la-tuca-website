import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Apartment from './components/Apartment';
import Gallery from './components/Gallery';
import { Features } from './components/HomeSections';
import Location from './components/Location';
import Plans from './components/Plans';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <Apartment />
      <Gallery />
      <Features />
      <Location />
      <Plans />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </LanguageProvider>
  );
}

export default App;
