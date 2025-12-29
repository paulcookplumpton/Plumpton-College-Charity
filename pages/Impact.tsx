
import React from 'react';
import { CASE_STUDIES } from '../constants';
import { Quote, Sparkles, GraduationCap } from 'lucide-react';

const Impact: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-emerald-950 py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block px-4 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold tracking-widest uppercase mb-4">The Human Face of Philanthropy</span>
          <h1 className="text-5xl font-bold text-white mb-6">Stories of Transformation</h1>
          <p className="text-xl text-emerald-300 font-light max-w-2xl mx-auto">
            Real impact measured in careers launched, futures secured, and potential fulfilled.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16">
          {CASE_STUDIES.map((study, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/2">
                <div className="relative">
                  <img 
                    src={`https://images.unsplash.com/photo-${1517486808906 + idx}-6ad7e063d3f9?auto=format&fit=crop&q=80&w=800`} 
                    alt={`Student success story ${idx}`} 
                    className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-emerald-600 p-6 rounded-2xl shadow-xl">
                    <Quote className="text-white h-8 w-8 opacity-50" />
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-bold text-emerald-950 mb-6">{study.student}</h3>
                <div className="space-y-8">
                  <div className="border-l-4 border-emerald-100 pl-6">
                    <p className="text-stone-500 text-sm uppercase font-bold mb-1">The Challenge</p>
                    <p className="text-stone-700 leading-relaxed">{study.situation}</p>
                  </div>
                  <div className="border-l-4 border-emerald-500 pl-6">
                    <p className="text-stone-500 text-sm uppercase font-bold mb-1">Our Intervention</p>
                    <p className="text-stone-900 font-medium leading-relaxed">{study.support}</p>
                  </div>
                  <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 flex items-start">
                    <Sparkles className="h-6 w-6 text-emerald-600 mr-4 flex-shrink-0" />
                    <div>
                      <p className="text-stone-500 text-sm uppercase font-bold mb-1">Outcome</p>
                      <p className="text-emerald-900 font-bold leading-relaxed">{study.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Diversity Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-emerald-950 mb-8">Diversity in the Vines</h2>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                Through our partnership with Cobham House Vineyard, we are actively breaking down barriers for underrepresented groups in wine education. Our scholarships offer not just financial support, but visibility and opportunity for a new generation of winemakers from Asian, Black, and other ethnic communities.
              </p>
              <div className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-stone-200">
                <GraduationCap className="h-10 w-10 text-emerald-600 mr-4" />
                <p className="text-emerald-950 font-bold">
                  Up to £2,000 provided for students from "global majority" backgrounds in Viticulture.
                </p>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800" 
                alt="Diverse group of students" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
