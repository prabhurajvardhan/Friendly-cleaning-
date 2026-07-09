import { ArrowRight } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';

export default function SplitSection() {
  return (
    <section className="bg-white">
      <div className="flex flex-col xl:flex-row min-h-[600px]">
        
        {/* Left Side: Before & After (Dark) */}
        <div className="w-full xl:w-1/2 bg-[#051b33] p-10 lg:p-20 flex flex-col justify-center text-white">
          <div className="max-w-xl mx-auto xl:ml-auto xl:mr-10 w-full">
            <h2 className="text-[#004de6] font-bold text-sm tracking-wider uppercase mb-3">See the Difference</h2>
            <h3 className="text-3xl lg:text-4xl font-extrabold mb-4">Before & After Results</h3>
            <p className="text-slate-300 mb-10 text-lg">Real results from real jobs.</p>
            
            <div className="mb-8 border-[6px] border-white/10 rounded-xl overflow-hidden shadow-2xl">
              <BeforeAfterSlider image="/assets/file_0000000020f871fd83a4453c2819921c.png" />
            </div>
            
            <button className="bg-white text-slate-900 font-bold py-3 px-6 rounded-lg inline-flex items-center gap-2 hover:bg-slate-100 transition-colors">
              View More Results <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right Side: Testimonials (Light) */}
        <div className="w-full xl:w-1/2 bg-white p-10 lg:p-20 flex flex-col justify-center">
          <div className="max-w-xl mx-auto xl:mr-auto xl:ml-10 w-full text-center xl:text-left">
            <h2 className="text-[#004de6] font-bold text-sm tracking-wider uppercase mb-3">What Our Customers Say</h2>
            <h3 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-8">Trusted by 1,500+ Customers</h3>
            
            <div className="flex justify-center xl:justify-start gap-1 text-[#ffcc00] mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            
            <blockquote className="text-xl text-slate-600 leading-relaxed italic mb-8 font-medium">
              "Amazing service! My windows have never looked better. The team was professional, on time, and very friendly. Highly recommend Friendly's!"
            </blockquote>
            
            <div className="flex items-center justify-center xl:justify-start gap-4">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64" 
                alt="Sarah M." 
                className="w-14 h-14 rounded-full object-cover border-2 border-[#004de6]/20"
              />
              <div className="text-left">
                <div className="font-bold text-slate-900 text-lg">Sarah M.</div>
                <div className="text-sm text-slate-500">Ontario, Canada</div>
              </div>
            </div>
            
            <div className="flex justify-center xl:justify-start gap-2 mt-12">
              <div className="w-2.5 h-2.5 rounded-full bg-[#004de6]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
