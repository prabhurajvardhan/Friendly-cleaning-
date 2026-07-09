import { Phone, ChevronDown, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white sticky top-0 z-50 border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="text-[#ffcc00]">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-[#051b33] leading-none uppercase">Friendly's</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Solar and Window Cleaning</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-slate-900 font-bold hover:text-[#004de6] border-b-2 border-[#004de6] pb-1">Home</a>
            <div className="relative group flex items-center gap-1 cursor-pointer">
              <a href="#services" className="text-slate-600 font-bold hover:text-[#004de6] transition-colors">Services</a>
              <ChevronDown size={16} className="text-slate-400 group-hover:text-[#004de6]" />
            </div>
            <a href="#about" className="text-slate-600 font-bold hover:text-[#004de6] transition-colors">About Us</a>
            <a href="#" className="text-slate-600 font-bold hover:text-[#004de6] transition-colors">Gallery</a>
            <a href="#" className="text-slate-600 font-bold hover:text-[#004de6] transition-colors">Reviews</a>
            <a href="#" className="text-slate-600 font-bold hover:text-[#004de6] transition-colors">Service Areas</a>
            <a href="#" className="text-slate-600 font-bold hover:text-[#004de6] transition-colors">Contact</a>
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center">
            <button className="bg-[#004de6] text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-md">
              <FileTextIcon className="w-4 h-4" />
              Get a Free Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button className="text-slate-900 p-2">
              <Menu size={28} />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

function FileTextIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
