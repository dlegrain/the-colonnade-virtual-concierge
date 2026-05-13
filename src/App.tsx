import Hero from './components/Hero';
import Chat from './components/Chat';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center">
      {/* Background Mesh */}
      <div className="mesh-gradient">
        <div className="mesh-1" />
        <div className="mesh-2" />
        <div className="mesh-3" />
      </div>

      {/* Navigation Rail / Header */}
      <header className="w-full max-w-7xl mx-auto flex justify-between items-center px-12 py-10 border-b border-white/10 mb-16 relative z-10">
        <div className="flex flex-col">
          <h1 className="font-serif text-2xl font-light tracking-[0.3em] uppercase text-gold">
            The Colonnade
          </h1>
          <p className="text-[10px] tracking-[0.5em] uppercase opacity-60 mt-1">Little Venice, London — Est. 1886</p>
        </div>
        
        <nav className="flex items-center gap-8">
          <a href="#" className="hidden sm:block text-[11px] uppercase tracking-widest font-medium text-slate-300 hover:text-gold transition-colors">Our Suites</a>
          <a href="#" className="hidden sm:block text-[11px] uppercase tracking-widest font-medium text-slate-300 hover:text-gold transition-colors">Experience</a>
          <button className="px-6 py-2 border border-gold text-gold text-[11px] uppercase tracking-widest rounded-full hover:bg-gold hover:text-white transition-all duration-300 shadow-lg shadow-gold/10">
            Book Now
          </button>
        </nav>
      </header>

      <main className="w-full max-w-7xl relative z-10">
        <Hero />
        
        <div className="mt-32 mb-24 flex flex-col items-center px-6">
          <div className="text-center mb-16 max-w-2xl">
            <span className="inline-block px-4 py-1 bg-gold/10 text-gold rounded-full text-[10px] uppercase tracking-[0.3em] font-medium border border-gold/20 mb-6">
              Virtual Assistance
            </span>
            <h2 className="text-5xl font-light leading-tight mb-6">
              Welcome to <br/>
              <span className="italic font-serif text-gold">Your London Home</span>
            </h2>
            <p className="text-slate-400 font-light leading-relaxed">
              I am your official virtual concierge. How may I assist with your stay today?
            </p>
          </div>
          
          <Chat />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto py-10 px-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 text-[10px] tracking-[0.3em] relative z-10">
        <div className="flex gap-10">
          <span>+44 20 7286 1052</span>
          <span>2 WARRINGTON CRESCENT, LONDON W9 1ER</span>
        </div>

        <div className="font-serif italic text-xs tracking-normal">
          © 2024 THE COLONNADE HOTEL
        </div>

        <div className="flex items-center gap-6">
          <span className="cursor-pointer hover:text-gold transition-colors">PRIVACY</span>
          <span className="cursor-pointer hover:text-gold transition-colors">TERMS</span>
        </div>
      </footer>
    </div>
  );
}

