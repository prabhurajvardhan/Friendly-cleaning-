import { Star, ShieldCheck, ThumbsUp, ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-[#f8fafc] overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
      {/* Background abstract shape if needed */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[120%] bg-blue-50/50 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#004de6] text-xs font-bold uppercase tracking-wider mb-6">
              Professional. Reliable. Friendly.
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold text-[#0f172a] leading-[1.1] mb-6 tracking-tight">
              Cleaner Windows.<br />
              Brighter Views.<br />
              <span className="text-[#ffcc00]">Better Efficiency.</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-lg font-medium leading-relaxed">
              Expert window cleaning, solar panel cleaning, pressure washing & gutter cleaning for homes and businesses across Canada.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-100">
                <div className="bg-yellow-100 p-2 rounded-full text-[#ffcc00]">
                  <Star size={20} className="fill-current" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">5-Star Rated</div>
                  <div className="text-xs text-slate-500">on Google</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-100">
                <div className="bg-blue-100 p-2 rounded-full text-[#004de6]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Licensed</div>
                  <div className="text-xs text-slate-500">& Insured</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-100">
                <div className="bg-blue-100 p-2 rounded-full text-[#004de6]">
                  <ThumbsUp size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">100% Satisfaction</div>
                  <div className="text-xs text-slate-500">Guarantee</div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button className="flex items-center justify-center gap-2 bg-[#004de6] text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-800 transition-colors shadow-lg shadow-blue-500/30 w-full sm:w-auto">
                Get a Free Quote
                <ArrowRight size={20} />
              </button>
              
              <button className="flex items-center justify-center gap-2 bg-white text-[#0f172a] border-2 border-slate-200 px-8 py-4 rounded-lg font-bold hover:border-[#004de6] hover:text-[#004de6] transition-colors w-full sm:w-auto">
                <Phone size={20} />
                Call (909) 513-6541
              </button>
            </div>
            
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-600 font-medium">
              <span className="text-red-500">📍</span>
              Proudly Serving Ontario, Canada & Surrounding Areas 🇨🇦
            </div>
          </div>
          
          {/* Right Image area */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] lg:h-[600px] w-full">
              <img 
                src="/assets/file_0000000020f871fd83a4453c2819921c.png" 
                alt="Professional Window Cleaner" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            
            {/* Overlay Quote Card */}
            <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-white rounded-xl shadow-2xl p-6 lg:p-8 max-w-sm border border-slate-100 z-10 hidden sm:block">
              <h3 className="font-bold text-xl text-slate-900 mb-2">Get Your Instant Quote</h3>
              <p className="text-sm text-slate-600 mb-5">Fast. Easy. No Obligation.</p>
              
              <button className="w-full bg-[#ffcc00] text-slate-900 font-bold py-3 px-4 rounded-lg flex items-center justify-between hover:bg-yellow-400 transition-colors mb-5">
                <span>Get Started Now</span>
                <ArrowRight size={18} />
              </button>
              
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64" alt="User" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 leading-tight">1,500+</div>
                  <div className="text-xs text-slate-500 font-medium">Happy Customers</div>
                </div>
              </div>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
}
