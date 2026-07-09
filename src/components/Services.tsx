import { Grid, Sun, Droplets, Home, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Window Cleaning',
    description: 'Streak-free windows for a crystal clear view, inside and out.',
    image: '/assets/file_0000000020f871fd83a4453c2819921c.png',
    icon: Grid,
  },
  {
    title: 'Solar Panel Cleaning',
    description: 'Clean panels, better performance. Maximize your energy efficiency.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80',
    icon: Sun,
  },
  {
    title: 'Pressure Washing',
    description: 'Remove dirt, mold, and grime from any surface.',
    image: 'https://images.unsplash.com/photo-1585675100414-22b3ffee5cf6?auto=format&fit=crop&q=80',
    icon: Droplets,
  },
  {
    title: 'Gutter Cleaning',
    description: 'Protect your home from water damage and costly repairs.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80',
    icon: Home,
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-[#004de6] font-bold text-sm tracking-wider uppercase mb-3">Our Services</h2>
          <h3 className="text-4xl font-extrabold text-slate-900">
            Complete Exterior Cleaning <span className="text-[#004de6]">Solutions</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all duration-300">
              
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Floating Icon */}
                <div className="absolute -bottom-6 left-6 w-12 h-12 bg-[#004de6] rounded-lg shadow-lg flex items-center justify-center text-white border-4 border-white">
                  <service.icon size={20} />
                </div>
              </div>

              {/* Content */}
              <div className="pt-10 pb-8 px-6">
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                <a href="#" className="inline-flex items-center font-bold text-[#004de6] hover:text-blue-800 transition-colors">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-[#004de6] text-white font-bold py-3 px-8 rounded-lg inline-flex items-center gap-2 hover:bg-blue-800 transition-colors">
            View All Services <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
