import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'Our Model', page: 'our-model' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'About', page: 'about' },
    // { label: 'Blog', page: 'blog' },
    // { label: 'Careers', page: 'careers' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-light/90 dark:bg-dark/90 backdrop-blur-sm border-b border-light dark:border-dark">
      <nav className="section-container">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3"
          >
            <img src="/logo-2-2.jpg" alt="RemoteSolutions" className="h-10" />
          </button>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm font-medium ${currentPage === item.page
                  ? 'text-brand-primary'
                  : 'text-light-secondary dark:text-dark-secondary hover:text-brand-primary'
                  }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate('contact')}
              className="btn-primary"
            >
              See if our model fits
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-secondary"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>

          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-secondary"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-secondary"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg ${currentPage === item.page
                  ? 'bg-brand-primary/10 text-brand-primary'
                  : 'text-light-secondary dark:text-dark-secondary hover:bg-light-secondary dark:hover:bg-dark-secondary'
                  }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('contact');
                setMobileMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              See if our model fits
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};
