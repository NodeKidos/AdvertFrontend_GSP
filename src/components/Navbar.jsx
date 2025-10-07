import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import useAdmin from '../utils/useAdmin';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const {isAdmin} = useAdmin()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = (path) =>
    `hover:underline ${
      location.pathname === path ? 'font-bold underline' : ''
    }`;

  return !isAdmin &&
  <header
      className={`w-full z-50 fixed top-0 left-0 transition-all duration-300 ${
        scrolled ? '' : 'bg-transparent'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-yellow-400 px-6 py-2 rounded-full shadow-md mt-4 justify-between'
            : 'px-4 md:px-12 py-4 justify-start'
        }`}
      >
        {/* Show logo only after scroll */}
        {scrolled && (
          <div className="flex items-center gap-2">
            <img src={logo} loading="lazy" alt="Logo" className="h-10" />
          </div>
        )}

        {/* Nav links */}
        <ul
          className={`flex gap-6 md:text-[36px] font-capriola text-black md:text-base ${
            scrolled ? '' : 'ml-0'
          } ${scrolled ? 'ml-auto' : ''}`}
        >
          <li>
            <Link to="/" className={linkClass('/')}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/offers" className={linkClass('/offers')}>
              Offers
            </Link>
          </li>
          <li>
            <Link to="/contact" className={linkClass('/contact')}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </header>
}
