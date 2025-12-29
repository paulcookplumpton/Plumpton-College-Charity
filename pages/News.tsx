
import React from 'react';
import { NEWS_ITEMS } from '../constants';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

const News: React.FC = () => {
  return (
    <div className="bg-stone-50 pb-24">
      {/* Header */}
      <section className="bg-emerald-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">News & Community</h1>
          <p className="text-xl text-emerald-200 max-w-2xl font-light">
            Stay updated with our latest initiatives, success stories, and upcoming events as we approach our centenary.
          </p>
        </div>
      </section>

      {/* Featured News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 mb-24">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-3/5">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200" 
              alt="Centenary Celebration" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:w-2/5 p-12 flex flex-col justify-center">
            <div className="flex items-center text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
              <Calendar className="h-4 w-4 mr-2" />
              June 27, 2026
            </div>
            <h2 className="text-4xl font-bold text-emerald-950 mb-6 leading-tight">The Centenary Ball: A Century of Innovation</h2>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Join us for a major gala event designed to raise the funds that will power our next century of support. We're celebrating 100 years of the college's formal induction of its first cohort.
            </p>
            <button className="bg-emerald-800 text-white px-8 py-3 rounded-md font-bold hover:bg-emerald-900 transition-all shadow-md self-start">
              Learn More & Register
            </button>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {NEWS_ITEMS.map((item) => (
            <article key={item.id} className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden flex flex-col group">
              <div className="h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center text-stone-400 text-xs font-bold mb-4 uppercase">
                  <Tag className="h-3 w-3 mr-2 text-emerald-600" />
                  Foundation News
                  <span className="mx-2">•</span>
                  {item.date}
                </div>
                <h3 className="text-2xl font-bold text-emerald-950 mb-4 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-grow">
                  {item.summary}
                </p>
                <button className="text-emerald-800 font-bold text-sm flex items-center hover:translate-x-2 transition-transform self-start">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-emerald-950 rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay Connected</h2>
            <p className="text-emerald-300 mb-10">
              Subscribe to our monthly newsletter for stories of impact, funding deadlines, and college updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-grow px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-emerald-300 outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button className="bg-emerald-500 text-emerald-950 px-8 py-4 rounded-xl font-bold hover:bg-emerald-400 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
