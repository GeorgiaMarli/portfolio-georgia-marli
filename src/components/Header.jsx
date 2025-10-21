import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/sobre', label: t('nav.about') },
    { to: '/servicos', label: t('nav.services') },
    { to: '/contato', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-background/80 shadow-sm backdrop-blur-md">
      <nav className="container mx-auto flex max-w-6xl items-center justify-between p-4">
        <NavLink to="/" className="text-2xl font-bold font-display text-brand-primary">
          Georgia M.
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-medium text-brand-text/80 transition-colors hover:text-brand-primary ${
                  isActive ? 'font-bold text-brand-primary' : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <LanguageSwitcher />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-4 text-2xl text-brand-text"
            aria-label="Abrir menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="flex flex-col space-y-4 p-4 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg p-3 text-center font-medium transition-colors hover:bg-brand-secondary ${
                  isActive ? 'bg-brand-primary/50 font-bold' : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;