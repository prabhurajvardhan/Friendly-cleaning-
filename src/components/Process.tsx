import { ArrowRight } from 'lucide-react';

const steps = [
  {
    num: '1',
    title: 'Get a Free Quote',
    description: 'Request a quote online or give us a call.',
  },
  {
    num: '2',
    title: 'We Do the Work',
    description: 'Our team arrives on time and gets the job done right.',
  },
  {
    num: '3',
    title: 'Enjoy the Results',
    description: 'Enjoy a cleaner, brighter property instantly.',
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8">
            <h2 className="text-[#004de6] font-bold text-sm tracking-wider uppercase mb-3">Our Simple Process</h2>
            <h3 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-12">
              Easy as 1, 2, 3
            </h3>

            <div className="relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-8 left-10 right-10 h-0.5 bg-blue-100 -z-10"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                {steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-start md:items-center text-left md:text-center relative">
                    {/* Arrow for connecting line on desktop */}
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-8 -right-4 text-blue-200">
                        <ArrowRight size={20} />
                      </div>
                    )}
                    
                    <div className="w-16 h-16 rounded-full bg-[#051b33] text-white flex items-center justify-center text-xl font-bold mb-6 shadow-lg border-4 border-white">
                      {step.num}
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action Card */}
          <div className="lg:col-span-4">
            <div className="bg-[#051b33] rounded-2xl p-8 lg:p-10 text-white shadow-2xl relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border-[20px] border-white/5 rounded-full pointer-events-none"></div>
              
              <h3 className="text-2xl font-extrabold mb-4 relative z-10">
                Ready for a Cleaner & Brighter Property?
              </h3>
              <p className="text-slate-300 mb-8 relative z-10 text-sm">
                Book your service today and see the Friendly's difference!
              </p>
              
              <button className="w-full bg-[#ffcc00] text-slate-900 font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-400 transition-colors shadow-lg relative z-10">
                Get Your Free Quote <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
