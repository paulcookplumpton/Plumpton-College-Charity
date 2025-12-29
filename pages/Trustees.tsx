
import React from 'react';
import { TRUSTEES } from '../constants';
// Added Users icon to imports
import { Scale, Eye, ShieldCheck, Briefcase, Users } from 'lucide-react';

const Trustees: React.FC = () => {
  return (
    <div className="bg-stone-50">
      <section className="bg-emerald-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Governance & Stewardship</h1>
          <p className="text-xl text-emerald-200 max-w-2xl mx-auto font-light leading-relaxed">
            Operating with a high degree of transparency and professional oversight to ensure every penny reaches its intended recipient.
          </p>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-emerald-950">Board of Trustees</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4 mb-8"></div>
          <p className="text-stone-500">Expertise from fields including law, surveying, and educational leadership.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TRUSTEES.map((trustee, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm overflow-hidden group hover:shadow-xl transition-shadow border border-stone-100">
              <div className="h-64 bg-stone-100 flex items-center justify-center relative overflow-hidden">
                <Users className="h-20 w-20 text-stone-300" />
                <div className="absolute inset-0 bg-emerald-900/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-emerald-950 mb-1">{trustee.name}</h3>
                <p className="text-emerald-700 font-semibold text-sm uppercase tracking-wider mb-4">{trustee.role}</p>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {trustee.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-emerald-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Transparent Management</h2>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-emerald-800 p-3 rounded-xl mr-6">
                    <Scale className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Legal Accountability</h4>
                    <p className="text-emerald-300 leading-relaxed">Regulated by the Charity Commission (No. 284719), adhering to rigorous post-war trust standards updated for the modern era.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-emerald-800 p-3 rounded-xl mr-6">
                    <Eye className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Financial Transparency</h4>
                    <p className="text-emerald-300 leading-relaxed">Consistent management of resources with expenditure strictly directed toward the charitable objects of the trust.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-emerald-800 p-3 rounded-xl mr-6">
                    <ShieldCheck className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Strategic Integration</h4>
                    <p className="text-emerald-300 leading-relaxed">Close alignment between college strategic objectives and philanthropic activities through trustee leadership.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-12 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold mb-8 text-emerald-400">Governance Framework</h3>
              <p className="text-emerald-100 italic mb-8">
                "The foundation represents a critical financial and philanthropic engine that enables our mission to transcend standard governmental funding parameters."
              </p>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-emerald-300">Registration Date</span>
                  <span className="font-mono">1981-1982 Update</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-emerald-300">Trust Deed</span>
                  <span className="font-mono">Aug 25, 1945</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-emerald-300">Legal Name</span>
                  <span className="text-xs text-right ml-4">Plumpton College Charitable Foundation (Inc. O.T. Norris)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trustees;
