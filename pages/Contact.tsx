
import React from 'react';
import { Mail, Phone, MapPin, ExternalLink, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-emerald-950 mb-6">Get in Touch</h1>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Our Bursary Officer is available to guide you through every step of the application or donation process.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div className="flex items-start">
                <div className="bg-emerald-100 p-4 rounded-2xl mr-6">
                  <Mail className="h-6 w-6 text-emerald-800" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-950 mb-2">Email Us</h4>
                  <p className="text-stone-600 mb-1">General Inquiries: foundation@plumpton.ac.uk</p>
                  <p className="text-emerald-700 font-semibold underline">Bursary Support: bursary@plumpton.ac.uk</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-100 p-4 rounded-2xl mr-6">
                  <Phone className="h-6 w-6 text-emerald-800" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-950 mb-2">Call Us</h4>
                  <p className="text-stone-600">Foundation Office: +44 (0) 1273 890454</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-100 p-4 rounded-2xl mr-6">
                  <MapPin className="h-6 w-6 text-emerald-800" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-950 mb-2">Our Location</h4>
                  <p className="text-stone-600">
                    Plumpton College, Ditchling Road,<br />
                    Plumpton, Lewes, East Sussex, BN7 3AE
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-100 p-4 rounded-2xl mr-6">
                  <Clock className="h-6 w-6 text-emerald-800" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-950 mb-2">Office Hours</h4>
                  <p className="text-stone-600">Monday — Friday: 9:00 AM — 5:00 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-stone-100">
              <h3 className="text-2xl font-bold text-emerald-950 mb-8">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-stone-500 text-sm font-bold mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-stone-500 text-sm font-bold mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-stone-500 text-sm font-bold mb-2">Subject</label>
                  <select className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option>Bursary Inquiry</option>
                    <option>Donation & Giving</option>
                    <option>Centenary Ball</option>
                    <option>General Support</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-500 text-sm font-bold mb-2">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"></textarea>
                </div>
                <button className="w-full py-4 bg-emerald-800 text-white rounded-xl font-bold shadow-lg hover:bg-emerald-900 transition-all">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Application Portal CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-emerald-50 p-12 rounded-3xl border border-emerald-100 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-emerald-950 mb-4">Student Application Process</h2>
          <p className="text-stone-600 mb-8">
            We utilize the Applicaa portal to ensure a secure and efficient application process. Students are required to provide evidence of household income (Universal Credit, P60s, etc.).
          </p>
          <a href="#" className="inline-flex items-center px-8 py-3 bg-emerald-800 text-white rounded-md font-bold hover:bg-emerald-900 transition-all">
            Access Application Portal
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
