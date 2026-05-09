import '../src/index.css';

import Header     from './components/Header';
import Hero       from './components/Hero';
import TrustBar   from './components/TrustBar';
import WhatWeDo   from './components/WhatWeDo';
import Services   from './components/Services';
import WhyApex    from './components/WhyApex';
import WhoWeHelp  from './components/WhoWeHelp';
import BottomCTA  from './components/BottomCTA';
import Contact    from './components/Contact';
import Careers    from './components/Careers';
import Footer     from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <WhatWeDo />
        <Services />
        <WhyApex />
        <WhoWeHelp />
        <BottomCTA />
        <Contact />
        <Careers />
      </main>
      <Footer />
    </>
  );
}
