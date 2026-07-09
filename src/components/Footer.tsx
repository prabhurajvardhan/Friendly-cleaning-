import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#031526] text-white">
      {/* Contact Strip */}
      <div className="bg-[#004de6] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Phone size={24} className="text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Have Questions? We're Here to Help!</h4>
                <p className="text-blue-100 text-sm">Call us today for a free consultation.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Phone size={24} className="text-white hidden sm:block" />
              <div>
                <a href="tel:9095136541" className="text-2xl font-extrabold hover:text-blue-200 transition-colors block leading-none mb-1">(909) 513-6541</a>
                <p className="text-blue-100 text-sm font-medium">Mon - Sat: 8:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            
            {/* Brand Col */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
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
                  <span className="font-extrabold text-2xl tracking-tight text-white leading-none uppercase">Friendly's</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Solar and Window Cleaning</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 pr-4">
                Providing professional window cleaning, solar panel cleaning, pressure washing, and gutter cleaning services across Ontario, Canada.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#004de6] transition-colors"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#004de6] transition-colors"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#004de6] transition-colors"><Twitter size={18} /></a>
              </div>
            </div>

            {/* Links Col 1 */}
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Home</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">About Us</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Services</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Gallery</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Reviews</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Links Col 2 */}
            <div>
              <h4 className="font-bold text-lg mb-6">Our Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Window Cleaning</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Solar Panel Cleaning</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Pressure Washing</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Gutter Cleaning</a></li>
              </ul>
            </div>

            {/* Contact Col */}
            <div>
              <h4 className="font-bold text-lg mb-6">Service Areas</h4>
              <ul className="space-y-3 mb-6">
                <li className="text-slate-400 text-sm">Ontario</li>
                <li className="text-slate-400 text-sm">Toronto</li>
                <li className="text-slate-400 text-sm">Mississauga</li>
                <li className="text-slate-400 text-sm">Brampton</li>
                <li className="text-slate-400 text-sm">& Surrounding Areas</li>
              </ul>
              
              <h4 className="font-bold text-lg mb-6 mt-8">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <Phone size={18} className="text-[#ffcc00] shrink-0 mt-0.5" />
                  <a href="tel:9095136541" className="hover:text-white transition-colors">(909) 513-6541</a>
                </li>
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <Mail size={18} className="text-[#ffcc00] shrink-0 mt-0.5" />
                  <a href="mailto:info@friendlyscleaning.ca" className="hover:text-white transition-colors">info@friendlyscleaning.ca</a>
                </li>
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <MapPin size={18} className="text-[#ffcc00] shrink-0 mt-0.5" />
                  <span>Ontario, Canada 🍁</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Friendly's Solar And Window Cleaning. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
