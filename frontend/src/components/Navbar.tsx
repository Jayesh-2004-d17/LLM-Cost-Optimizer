import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-base font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
        >
          LLM Cost Optimizer
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <Link
            to="/"
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-slate-900 ${
              location.pathname === '/' ? 'text-slate-900' : ''
            }`}
          >
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('features')}
            className="cursor-pointer transition-colors whitespace-nowrap shrink-0 hover:text-slate-900"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('how-it-works')}
            className="cursor-pointer transition-colors whitespace-nowrap shrink-0 hover:text-slate-900"
          >
            How It Works
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/workload"
            onClick={() => setMobileMenuOpen(false)}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Calculate Savings
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-2 py-2 hover:bg-slate-50"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('features')}
              className="rounded-md px-2 py-2 text-left hover:bg-slate-50"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('how-it-works')}
              className="rounded-md px-2 py-2 text-left hover:bg-slate-50"
            >
              How It Works
            </button>
            <Link
              to="/workload"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Calculate Savings
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
