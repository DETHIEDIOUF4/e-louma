import Header from '../components/Header';
import Hero from '../components/Hero';
import Catalog from '../components/Catalog';
import HowItWorks from '../components/HowItWorks';
import Audience from '../components/Audience';
import Trust from '../components/Trust';
import AppCta from '../components/AppCta';
import Footer from '../components/Footer';
import { CatalogProvider } from '../context/CatalogContext';

export default function HomePage() {
  return (
    <CatalogProvider>
      <Header />
      <main>
        <Hero />
        <Catalog />
        <HowItWorks />
        <Audience />
        <Trust />
        <AppCta />
      </main>
      <Footer />
    </CatalogProvider>
  );
}
