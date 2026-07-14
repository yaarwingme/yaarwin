import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn, UserPlus } from 'lucide-react';
import Logo from './Logo';
import CTAButton from './CTAButton';
import { NAV_LINKS, REGISTER_URL } from '../lib/constants';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-yaar-black/95 backdrop-blur-md border-b border-yaar-green/20 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center transition-transform hover:scale-105">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === link.path
                    ? 'text-yaar-green'
                    : 'text-gray-300 hover:text-yaar-green'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <CTAButton href={REGISTER_URL} external variant="secondary" size="sm">
              <LogIn className="h-4 w-4" />
              Login
            </CTAButton>
            <CTAButton href={REGISTER_URL} external variant="primary" size="sm">
              <UserPlus className="h-4 w-4" />
              Register
            </CTAButton>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-yaar-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-yaar-black/98 backdrop-blur-md border-t border-yaar-green/20 animate-fade-in">
          <nav className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === link.path
                    ? 'text-yaar-green bg-yaar-green/10'
                    : 'text-gray-300 hover:text-yaar-green hover:bg-yaar-gray-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <CTAButton href={REGISTER_URL} external variant="secondary" size="md">
                <LogIn className="h-4 w-4" />
                Login
              </CTAButton>
              <CTAButton href={REGISTER_URL} external variant="primary" size="md">
                <UserPlus className="h-4 w-4" />
                Register Now
              </CTAButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
