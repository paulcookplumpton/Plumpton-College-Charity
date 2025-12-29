
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Award, Users, Sprout, Landmark, GraduationCap, ShieldCheck } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
            alt="South Downs Landscape" 
            className="w-full h-full object-cover brightness-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Nurturing Potential.<br />
              <span className="text-emerald-400">Removing Barriers.</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-10 leading-relaxed font-light">
              Ensuring no Plumpton College student is held back from their education due to financial or personal hardship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/donate" 
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center transition-all shadow-xl hover:-translate-y-1"
              >
                Help a Student Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/about" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center transition-all"
              >
                Our History & Origin
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats Card */}
        <div className="absolute bottom-0 right-0 left-0 translate-y-1/2 z-20 px-4 sm:px-6 lg:px-8 hidden md:block">
          <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-xl grid grid-cols-4 p-8 border border-stone-100">
            <div className="text-center border-r border-stone-100">
              <p className="text-emerald-800 text-4xl font-bold mb-1">1982</p>
              <p className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Founded</p>
            </div>
            <div className="text-center border-r border-stone-100">
              <p className="text-emerald-800 text-4xl font-bold mb-1">£9,000+</p>
              <p className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Annual Impact</p>
            </div>
            <div className="text-center border-r border-stone-100">
              <p className="text-emerald-800 text-4xl font-bold mb-1">100%</p>
              <p className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Direct Support</p>
            </div>
            <div className="text-center">
              <p className="text-emerald-800 text-4xl font-bold mb-1">Volunteer</p>
              <p className="text-stone-500 text-sm font-semibold uppercase tracking-wider">Board Run</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="pt-32 pb-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-emerald-700 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Simple Mission</span>
              <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-8 leading-tight">
                Removing barriers to education in the land-based sector.
              </h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                The Foundation exists to enable as many students as possible to enjoy a fulfilling college experience and reach their full potential. We raise funds for activities beyond the College's resources, from bus passes and meals to vital training equipment.
              </p>
              <p className="text-lg text-stone-600 mb-10 leading-relaxed font-medium italic">
                "Every penny we raise goes into supporting Plumpton College students."
              </p>
              <Link to="/purpose" className="text-emerald-800 font-bold flex items-center hover:translate-x-2 transition-transform">
                See how your donation makes a difference
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1000" 
                alt="Students in agricultural setting" 
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-100 rounded-full -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Core Areas of Support</h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
            <p className="text-emerald-200 max-w-2xl mx-auto text-lg">
              We focus on the essential needs that ensure students can focus on their studies and gain vital qualifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: GraduationCap, title: 'Student Bursaries', desc: 'Financial assistance for travel, accommodation, meals, and course materials.' },
              { icon: Award, title: 'Learning Resources', desc: 'Funding for laptops, specialist tools, and facility improvements.' },
              { icon: Users, title: 'Campus Life', desc: 'Enhancing the student experience through gym equipment and common room refurbishments.' },
              { icon: ShieldCheck, title: 'Hardship Grants', desc: 'Targeted support for students facing family crises or sudden financial shifts.' }
            ].map((pillar, idx) => (
              <div key={idx} className="bg-emerald-950/50 p-8 rounded-xl border border-emerald-800/50 hover:border-emerald-500 transition-all group">
                <pillar.icon className="h-12 w-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-emerald-300/80 leading-relaxed text-sm">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-50 rounded-3xl overflow-hidden shadow-sm flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <span className="text-emerald-700 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Royal Patronage</span>
              <h2 className="text-4xl font-bold text-emerald-950 mb-8 leading-tight">Supported by Her Majesty Queen Camilla</h2>
              <p className="text-stone-600 mb-8 leading-relaxed">
                As a local patron who grew up in Plumpton, Her Majesty has actively supported the college since 2009. Her patronage underscores the national importance of the land-based sector and the success of our students.
              </p>
              <ul className="space-y-4 mb-10 text-stone-700">
                <li className="flex items-start">
                  <div className="bg-emerald-100 p-1 rounded-full mr-3 mt-1">
                    <ArrowRight className="h-4 w-4 text-emerald-700" />
                  </div>
                  Long-standing connection to Plumpton village
                </li>
                <li className="flex items-start">
                  <div className="bg-emerald-100 p-1 rounded-full mr-3 mt-1">
                    <ArrowRight className="h-4 w-4 text-emerald-700" />
                  </div>
                  Personal presentation of the Queen’s Anniversary Prize 2024
                </li>
                <li className="flex items-start">
                  <div className="bg-emerald-100 p-1 rounded-full mr-3 mt-1">
                    <ArrowRight className="h-4 w-4 text-emerald-700" />
                  </div>
                  Regular visits and engagement with students and staff
                </li>
              </ul>
              <Link to="/about" className="inline-block px-8 py-3 bg-emerald-800 text-white rounded-md font-bold hover:bg-emerald-900 transition-all">
                Read About Our History
              </Link>
            </div>
            <div className="lg:w-1/2 relative h-[500px] lg:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200" 
                alt="Plumpton College Campus" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-emerald-900/10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-emerald-800 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Unlocking Potential for Every Student</h2>
          <p className="text-emerald-100 text-xl mb-12 font-light">
            Nearly all funds are directed straight to student support. Your donation directly fuels the education of a future agricultural leader.
          </p>
          <Link to="/donate" className="bg-white text-emerald-900 px-10 py-5 rounded-md font-bold text-xl shadow-2xl hover:bg-emerald-50 transition-all inline-block">
            Donate Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
