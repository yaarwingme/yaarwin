import { Link } from 'react-router-dom';
import { Mail, Shield, FileText, Info, Home, MessageCircle, Download } from 'lucide-react';
import Logo from './Logo';
import CTAButton from './CTAButton';
import { FOOTER_LINKS, REGISTER_URL } from '../lib/constants';

const ICON_MAP: Record<string, React.ReactNode> = {
  '/': <Home className="h-4 w-4" />,
  '/about': <Info className="h-4 w-4" />,
  '/privacy-policy': <Shield className="h-4 w-4" />,
  '/terms-and-conditions': <FileText className="h-4 w-4" />,
  '/disclaimer': <Info className="h-4 w-4" />,
  '/contact': <Mail className="h-4 w-4" />,
};

export default function Footer() {
  return (
    <footer className="bg-yaar-gray-900 border-t border-yaar-green/20 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-gray-400 max-w-md leading-relaxed">
              YaarWin Game is your complete guide to APK downloads, login, registration, and
              gaming features. Stay informed and play responsibly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href={REGISTER_URL} external size="sm">
                <UserPlusIcon />
                Register Now
              </CTAButton>
              <CTAButton href={REGISTER_URL} external size="sm" variant="outline">
                <Download className="h-4 w-4" />
                Download APK
              </CTAButton>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-yaar-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-yaar-green transition-colors"
                  >
                    {ICON_MAP[link.path]}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-yaar-white uppercase tracking-wider">
              Get Started
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-yaar-green transition-colors"
                >
                  YaarWin Register
                </a>
              </li>
              <li>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-yaar-green transition-colors"
                >
                  YaarWin Login
                </a>
              </li>
              <li>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-yaar-green transition-colors"
                >
                  YaarWin App Download
                </a>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-yaar-green transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-yaar-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} YaarWin Game. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            For informational purposes only. Play responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}

function UserPlusIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="22" y1="11" x2="16" y2="11" />
    </svg>
  );
}
