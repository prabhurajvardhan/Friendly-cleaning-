import { Users, Clock, ShieldCheck, FileCheck } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-[#f8fafc]" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Image Area */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl relative z-10 h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80" 
                alt="Friendly's Cleaning Worker" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Background Accent */}
            <div className="absolute -top-6 -right-6 w-full h-full bg-[#004de6]/10 rounded-2xl z-0"></div>

            {/* Google Rating Overlay */}
            <div className="absolute -bottom-8 left-8 bg-white p-5 rounded-xl shadow-lg border border-slate-100 z-20 flex flex-col items-center justify-center min-w-[140px]">
              <div className="flex items-center gap-1 text-[#ffcc00] mb-1">
                <StarIcon />
              </div>
              <div className="text-3xl font-extrabold text-slate-900 leading-none mb-1">5.0</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Google Rating</div>
              <div className="flex gap-0.5 mt-2">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} size={12} className="text-[#ffcc00]" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div>
            <h2 className="text-[#004de6] font-bold text-sm tracking-wider uppercase mb-3">About Us</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              Local, Friendly &<br />
              Committed to <span className="text-[#004de6]">Quality</span>
            </h3>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              We're a local cleaning company dedicated to providing top-quality services for homeowners and businesses. With attention to detail, professional equipment, and a friendly approach, we make your property shine.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left border-t border-slate-200 pt-10">
              <div className="flex flex-col items-center sm:items-start">
                <Users className="text-[#004de6] mb-3" size={28} />
                <div className="text-2xl font-extrabold text-slate-900 mb-1">1,500+</div>
                <div className="text-sm font-medium text-slate-500">Happy Customers</div>
              </div>
              
              <div className="flex flex-col items-center sm:items-start">
                <Clock className="text-[#004de6] mb-3" size={28} />
                <div className="text-2xl font-extrabold text-slate-900 mb-1">6+</div>
                <div className="text-sm font-medium text-slate-500">Years Experience</div>
              </div>
              
              <div className="flex flex-col items-center sm:items-start">
                <ShieldCheck className="text-[#004de6] mb-3" size={28} />
                <div className="text-2xl font-extrabold text-slate-900 mb-1">100%</div>
                <div className="text-sm font-medium text-slate-500">Satisfaction</div>
              </div>

              <div className="flex flex-col items-center sm:items-start">
                <FileCheck className="text-[#004de6] mb-3" size={28} />
                <div className="text-xl font-extrabold text-slate-900 mb-1 mt-1 leading-tight">Licensed</div>
                <div className="text-sm font-medium text-slate-500">& Insured</div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

function StarIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
