import '../src/index.css';

import Navbar   from './components/Header';
import Hero     from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import WhyApex  from './components/WhyApex';
import Careers  from './components/Careers';
import Contact  from './components/Contact';
import Footer   from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyApex />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
