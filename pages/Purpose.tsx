
import React from 'react';
import { Target, Shield, Zap, Laptop, Bus, Anchor, Dumbbell, Coffee } from 'lucide-react';

const Purpose: React.FC = () => {
  return (
    <div className="bg-stone-50">
      {/* Hero */}
      <section className="bg-emerald-900 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[40px] border-white rounded-full w-[800px] h-[800px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold mb-6">How We Support Our Students</h1>
          <p className="text-xl text-emerald-200 max-w-3xl leading-relaxed">
            Removing financial and practical barriers to ensure every student can complete their course and reach their full potential.
          </p>
        </div>
      </section>

      {/* Primary Initiatives */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100">
            <h2 className="text-3xl font-bold text-emerald-950 mb-8">Essential Student Bursaries</h2>
            <p className="text-stone-600 mb-8">Direct financial assistance to ensure those in hardship can continue their studies without compromise.</p>
            <div className="space-y-6">
              <div className="flex">
                <Bus className="h-6 w-6 text-emerald-600 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Transportation & Fuel</h4>
                  <p className="text-stone-600 text-sm">Paying for bus passes and fuel expenses so distance is not an impediment to attendance.</p>
                </div>
              </div>
              <div className="flex">
                <Shield className="h-6 w-6 text-emerald-600 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Accommodation & Meals</h4>
                  <p className="text-stone-600 text-sm">Supporting students facing housing difficulties or temporary family crises.</p>
                </div>
              </div>
              <div className="flex">
                <Target className="h-6 w-6 text-emerald-600 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Course Materials</h4>
                  <p className="text-stone-600 text-sm">Funding expensive safety gear, tools, and textbooks for hands-on land-based courses.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-950 text-emerald-50 p-10 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-bold mb-8">Learning Resources</h2>
            <p className="text-emerald-300 mb-8">Investing in educational equipment and facility improvements that enhance teaching and learning.</p>
            <div className="space-y-6">
              <div className="flex">
                <Laptop className="h-6 w-6 text-emerald-400 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Digital Inclusion</h4>
                  <p className="text-emerald-300 text-sm">Providing laptop computers for students who lack personal devices for remote learning.</p>
                </div>
              </div>
              <div className="flex">
                <Zap className="h-6 w-6 text-emerald-400 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Specialist Equipment</h4>
                  <p className="text-emerald-300 text-sm">Acquiring industry-standard tools and technology that fall outside standard budgets.</p>
                </div>
              </div>
              <div className="flex">
                <Shield className="h-6 w-6 text-emerald-400 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Facility Enhancements</h4>
                  <p className="text-emerald-300 text-sm">Continuous investment in student-facing spaces and practical training environments.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enrichment Projects */}
        <div className="bg-emerald-50 rounded-3xl p-12 lg:p-20">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-emerald-950 mb-6">Enrichment & Student Welfare</h2>
            <p className="text-stone-600 text-lg">
              Beyond academics, we believe in a well-rounded college experience that promotes recreation, health, and social connection.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="text-center group">
              <div className="w-20 h-20 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-700 transition-colors">
                <Anchor className="h-10 w-10 text-emerald-800 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-3">Sailing Dinghies</h3>
              <p className="text-stone-600 text-sm">Supporting adventure education and marine programmes on the water.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-700 transition-colors">
                <Bus className="h-10 w-10 text-emerald-800 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-3">Outcentre Minibus</h3>
              <p className="text-stone-600 text-sm">Improving transport for field trips to regional farms and woodlands.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-700 transition-colors">
                <Dumbbell className="h-10 w-10 text-emerald-800 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-3">Fitness Equipment</h3>
              <p className="text-stone-600 text-sm">Investing in multi-gym facilities for healthy recreation on campus.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-700 transition-colors">
                <Coffee className="h-10 w-10 text-emerald-800 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-3">Student Common Room</h3>
              <p className="text-stone-600 text-sm">Rejuvenating social spaces to build a stronger campus community.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Purpose;
