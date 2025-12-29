import React from 'react';
import { Heart, CreditCard, Scroll, Building2, Gift, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const Donate: React.FC = () => {
  return (
    <div className="bg-stone-50 pb-24">
      {/* Header */}
      <section className="bg-emerald-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Invest in the Future of the Land</h1>
          <p className="text-xl text-emerald-200 max-w-3xl mx-auto leading-relaxed font-light">
            Every contribution directly impacts the lives of our students and ensures the sustainability of the UK's vital land-based industries.
          </p>
        </div>
      </section>

      {/* Gift Aid Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <Gift className="h-10 w-10 text-emerald-600 mr-4" />
            <div>
              <h3 className="font-bold text-emerald-950">Boost your donation by 25% with Gift Aid</h3>
              <p className="text-stone-500 text-sm">We can reclaim 25p for every £1 you donate, at no extra cost to you.</p>
            </div>
          </div>
          <button className="bg-emerald-50 text-emerald-700 px-6 py-2 rounded-md font-bold text-sm border border-emerald-200">
            Learn more about Gift Aid
          </button>
        </div>
      </div>

      {/* Methods of Support */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              icon: CreditCard, 
              title: 'One-Time & Regular', 
              desc: 'Make a direct impact via our online payment gateway. Monthly giving provides stable income for scholarships.' 
            },
            { 
              icon: Scroll, 
              title: 'Legacy Gifts', 
              desc: 'Include the foundation in your estate planning, following in the footsteps of O.T. Norris.' 
            },
            { 
              icon: Building2, 
              title: 'Corporate Sponsorship', 
              desc: 'Partner with us to fund a specific research chair, a classroom, or a named scholarship.' 
            },
            { 
              icon: Sparkles, 
              title: 'Centenary Campaign', 
              desc: 'Support our 100-year milestone by sponsoring a table at the Centenary Ball or contributing to our capital fund.' 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:-translate-y-2 transition-transform">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <item.icon className="h-7 w-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-4">{item.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">{item.desc}</p>
              <button className="text-emerald-700 font-bold text-sm flex items-center hover:translate-x-1 transition-transform">
                Details <ArrowRight className="ml-1 h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Donation Form Mockup */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-100">
          <div className="bg-emerald-950 p-8 text-white">
            <h2 className="text-2xl font-bold">Secure Online Donation</h2>
            <p className="text-emerald-400 text-sm">Empowering students through your generosity.</p>
          </div>
          <div className="p-12">
            <div className="grid grid-cols-3 gap-4 mb-8">
              {['£25', '£50', '£100'].map(amount => (
                <button key={amount} className="py-4 border-2 border-stone-200 rounded-xl font-bold text-emerald-950 hover:border-emerald-500 hover:bg-emerald-50 transition-all">
                  {amount}
                </button>
              ))}
            </div>
            <div className="mb-8">
              <label className="block text-stone-500 text-sm font-bold mb-2">Custom Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 font-bold">£</span>
                <input type="number" className="w-full pl-10 pr-4 py-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Enter amount" />
              </div>
            </div>
            <button className="w-full py-5 bg-emerald-800 text-white rounded-xl font-bold shadow-lg hover:bg-emerald-900 transition-all flex items-center justify-center">
              <Heart className="h-5 w-5 mr-2 fill-current" />
              Proceed to Payment
            </button>
            <div className="mt-6 flex items-center justify-center text-stone-400 text-xs">
              <CheckCircle className="h-4 w-4 mr-2 text-emerald-500" />
              Secure 256-bit SSL Encrypted Transaction
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;