import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // Install lucide-react for icons: npm install lucide-react

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // For mobile menu toggle
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'bg-crimson-600 text-white' : 'text-white hover:text-gold';

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-crimson-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="https://via.placeholder.com/40/FFD700/FFFFFF?text=Z"
            alt="Zeal Ministry Logo"
            className="h-10 w-10 rounded-full"
          />
          <span className="text-2xl font-bold text-gold">Zeal Ministry</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 items-center">
          <li>
            <Link to="/" className={`px-3 py-2 rounded-md font-semibold ${isActive('/')}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/events" className={`px-3 py-2 rounded-md font-semibold ${isActive('/events')}`}>
              Events
            </Link>
          </li>
          <li>
            <Link to="/about" className={`px-3 py-2 rounded-md font-semibold ${isActive('/about')}`}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`px-3 py-2 rounded-md font-semibold ${isActive('/contact')}`}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/give" className={`px-3 py-2 rounded-md font-semibold ${isActive('/give')}`}>
              Give
            </Link>
          </li>
          {/* Optional Dropdown for Sermons */}
          <li className="relative group">
            <button className="px-3 py-2 rounded-md font-semibold text-white hover:text-gold">
              Sermons
            </button>
            <ul className="absolute hidden group-hover:block bg-crimson-800 rounded-lg shadow-lg mt-2 w-48">
              <li>
                <Link to="/sermons" className="block px-4 py-2 text-white hover:bg-crimson-600">
                  All Sermons
                </Link>
              </li>
              <li>
                <Link to="/sermons/latest" className="block px-4 py-2 text-white hover:bg-crimson-600">
                  Latest Sermons
                </Link>
              </li>
            </ul>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white focus:outline-none" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-crimson-800`}>
        <ul className="flex flex-col space-y-4 p-4">
          <li>
            <Link to="/" className={`block px-3 py-2 rounded-md font-semibold ${isActive('/')}`} onClick={toggleMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/events" className={`block px-3 py-2 rounded-md font-semibold ${isActive('/events')}`} onClick={toggleMenu}>
              Events
            </Link>
          </li>
          <li>
            <Link to="/about" className={`block px-3 py-2 rounded-md font-semibold ${isActive('/about')}`} onClick={toggleMenu}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`block px-3 py-2 rounded-md font-semibold ${isActive('/contact')}`} onClick={toggleMenu}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/give" className={`block px-3 py-2 rounded-md font-semibold ${isActive('/give')}`} onClick={toggleMenu}>
              Give
            </Link>
          </li>
          <li>
            <Link to="/sermons" className={`block px-3 py-2 rounded-md font-semibold ${isActive('/sermons')}`} onClick={toggleMenu}>
              Sermons
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;