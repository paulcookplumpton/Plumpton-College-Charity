
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Landmark, Users, Sprout, Info, Phone, Newspaper } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home', icon: Landmark },
    { path: '/about', label: 'History & Legacy', icon: Info },
    { path: '/purpose', label: 'Our Purpose', icon: Sprout },
    { path: '/impact', label: 'Impact', icon: Heart },
    { path: '/trustees', label: 'Governance', icon: Users },
    { path: '/news', label: 'News', icon: Newspaper },
    { path: '/contact', label: 'Contact', icon: Phone },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex flex-col">
                <span className="text-emerald-900 font-bold text-xl leading-tight">Plumpton College</span>
                <span className="text-emerald-700 text-xs font-semibold tracking-wider uppercase">Charitable Foundation</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-emerald-800 bg-emerald-50'
                      : 'text-stone-600 hover:text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/donate"
                className="ml-4 px-6 py-2.5 bg-emerald-800 text-white rounded-md text-sm font-bold hover:bg-emerald-900 transition-all shadow-md active:scale-95"
              >
                Donate Now
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-stone-600 hover:text-emerald-800 p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-100 py-4 px-4 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-emerald-800 bg-emerald-50'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                <link.icon className="h-5 w-5" />
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              to="/donate"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 flex items-center justify-center space-x-2 w-full px-4 py-3 bg-emerald-800 text-white rounded-md font-bold shadow-md"
            >
              <Heart className="h-5 w-5 fill-current" />
              <span>Donate Now</span>
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-emerald-900/50 pb-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-xl font-bold mb-6">Foundation</h3>
              <p className="text-emerald-300 text-sm leading-relaxed mb-6">
                Removing barriers to education since 1945. Supporting the next generation of land-based professionals in the heart of the South Downs.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-emerald-300">
                <li><Link to="/about" className="hover:text-white">Our History</Link></li>
                <li><Link to="/impact" className="hover:text-white">Impact Stories</Link></li>
                <li><Link to="/news" className="hover:text-white">News & Events</Link></li>
                <li><Link to="/donate" className="hover:text-white">Ways to Give</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Areas of Support</h4>
              <ul className="space-y-4 text-sm text-emerald-300">
                <li><Link to="/purpose" className="hover:text-white">Financial Hardship</Link></li>
                <li><Link to="/purpose" className="hover:text-white">Specialist Equipment</Link></li>
                <li><Link to="/purpose" className="hover:text-white">Viticulture Research</Link></li>
                <li><Link to="/purpose" className="hover:text-white">Environmental Impact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Contact Us</h4>
              <div className="space-y-4 text-sm text-emerald-300">
                <p>Plumpton College,<br />Ditchling Road, Plumpton,<br />Lewes BN7 3AE</p>
                <p>Email: bursary@plumpton.ac.uk</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-emerald-400 font-medium">
            <div className="mb-4 md:mb-0 space-x-6">
              <span>&copy; {new Date().getFullYear()} THE PLUMPTON COLLEGE CHARITABLE FOUNDATION (INCORPORATING O.T. Norris)</span>
              <span>Registered Charity Number: 284719</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
              <a href="#" className="hover:text-white">Freedom of Information</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
