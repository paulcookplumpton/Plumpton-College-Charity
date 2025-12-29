
import React from 'react';
import { MILESTONES } from '../constants';
import { History, ShieldCheck, Crown, Landmark } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-stone-50 pb-24">
      {/* Header */}
      <section className="bg-emerald-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">History & Origin</h1>
            <p className="text-xl text-emerald-200 leading-relaxed font-light">
              Formally registered on 19 May 1982, the Charitable Foundation has been the philanthropic heart of Plumpton College for over four decades.
            </p>
          </div>
        </div>
      </section>

      {/* Facts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-emerald-700">
            <ShieldCheck className="h-10 w-10 text-emerald-700 mb-6" />
            <h3 className="text-xl font-bold text-emerald-950 mb-4">Foundation 1982</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              Established to provide financial support for student needs and activities that fall outside the college's normal funding.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-emerald-700">
            <Landmark className="h-10 w-10 text-emerald-700 mb-6" />
            <h3 className="text-xl font-bold text-emerald-950 mb-4">Incorporating O.T. Norris</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              Named in honour of Oswald Thomas Norris, a notable Sussex figure whose philanthropic intent continues to support future generations.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-emerald-700">
            <Crown className="h-10 w-10 text-emerald-700 mb-6" />
            <h3 className="text-xl font-bold text-emerald-950 mb-4">Queen Camilla, Patron</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              Her Majesty has served as Patron since 2009, underlining the importance of rural education to the nation.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <h2 className="text-3xl font-bold text-emerald-950 mb-8">The Legacy of O.T. Norris</h2>
            <div className="space-y-6 text-stone-700 leading-relaxed">
              <p>
                The foundation's creation was tied to the generosity of Oswald Thomas "O.T." Norris, a wine and spirits merchant and a supporter of agricultural education in Sussex.
              </p>
              <p>
                Essentially, the Foundation began as a trust to benefit Plumpton students, ensuring that Norris's philanthropic legacy would continue to empower those entering the land-based industries. 
              </p>
              <p>
                Over the years, the Foundation has stayed true to this origin, continually adapting its support to meet students' most pressing needs—from bus passes and meals to larger projects like new training equipment.
              </p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=1000" 
              alt="Plumpton College Archival Image" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="text-center mb-20">
          <History className="h-12 w-12 text-emerald-800 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-emerald-950">Key Milestones</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4 mb-8"></div>
        </div>

        <div className="relative border-l-2 border-emerald-100 ml-4 md:ml-0 md:left-1/2">
          {MILESTONES.map((item, idx) => (
            <div key={idx} className={`mb-16 relative ${idx % 2 === 0 ? 'md:pr-12 md:text-right md:-left-[50%]' : 'md:pl-12 md:left-[50%]'}`}>
              {/* Dot */}
              <div className="absolute top-0 left-[-9px] md:left-auto md:right-[-9px] w-4 h-4 rounded-full bg-emerald-700 border-4 border-white shadow-sm z-10" 
                   style={idx % 2 !== 0 ? { left: '-9px' } : {}}></div>
              
              <div className="bg-white p-8 rounded-xl shadow-md border border-stone-100 max-w-lg mx-auto md:mx-0">
                <span className="text-emerald-700 font-bold text-xl mb-2 block">{item.year}</span>
                <div className="space-y-2">
                  <h4 className="font-bold text-stone-900 text-lg leading-tight">{item.institution}</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">{item.charitable}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
