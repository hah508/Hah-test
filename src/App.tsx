import import_react from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans relative flex flex-col selection:bg-cyan-500/30">
      {/* Mesh Gradient Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vh] rounded-full bg-blue-600/30 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vh] rounded-full bg-purple-600/20 blur-[120px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30vw] h-[40vh] rounded-full bg-cyan-500/10 blur-[100px]"></div>
      </div>
      
      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Pricing />
        </main>
        <Footer />
      </div>
    </div>
  );
}
