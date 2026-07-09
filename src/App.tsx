/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import SplitSection from './components/SplitSection';
import Process from './components/Process';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-[#004de6] selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <SplitSection />
        <Process />
      </main>
      <Footer />
    </div>
  );
}
