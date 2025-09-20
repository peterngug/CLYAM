import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // Install lucide-react for icons: npm install lucide-react

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // For mobile menu toggle
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'bg-crimson-600 text-white' : 'text-white hover:text-gold';

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-crimson-900 text-white shadow-lg border-b border-crimson-800 sticky top-0 z-50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/clyam.png"
            alt="CLYAM Ministry Logo"
            className="h-10 w-10 rounded-full border-2 border-gold object-cover bg-white"
            onError={e => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/40/FFD700/FFFFFF?text=C'; }}
          />
          <span className="text-2xl font-bold text-gold tracking-wide">CLYAM Ministry</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 items-center">
          <li>
            <Link to="/" className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/')}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/events" className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/events')}`}>
              Events
            </Link>
          </li>
          <li>
            <Link to="/about" className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/about')}`}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/contact')}`}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/give" className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/give')}`}>
              Give
            </Link>
          </li>
          {/* Accessible Dropdown for Sermons */}
          <li className="relative group">
            <button className="px-4 py-2 rounded-lg font-semibold text-white hover:text-gold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gold" tabIndex={0} aria-haspopup="true">
              Sermons
            </button>
            <ul className="absolute left-0 mt-2 w-48 bg-crimson-800 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto transition-all duration-200">
              <li>
                <Link to="/sermons" className="block px-4 py-2 text-white hover:bg-crimson-600 rounded-t-lg transition-colors duration-200">
                  All Sermons
                </Link>
              </li>
              <li>
                <Link to="/sermons/latest" className="block px-4 py-2 text-white hover:bg-crimson-600 rounded-b-lg transition-colors duration-200">
                  Latest Sermons
                </Link>
              </li>
            </ul>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-gold p-2 rounded-lg transition-colors duration-200" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu with animation */}
      <div className={`md:hidden bg-crimson-800 transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <ul className="flex flex-col space-y-2 p-4">
          <li>
            <Link to="/" className={`block px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/')}`} onClick={toggleMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/events" className={`block px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/events')}`} onClick={toggleMenu}>
              Events
            </Link>
          </li>
          <li>
            <Link to="/about" className={`block px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/about')}`} onClick={toggleMenu}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`block px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/contact')}`} onClick={toggleMenu}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/give" className={`block px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/give')}`} onClick={toggleMenu}>
              Give
            </Link>
          </li>
          <li>
            <Link to="/sermons" className={`block px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${isActive('/sermons')}`} onClick={toggleMenu}>
              Sermons
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;