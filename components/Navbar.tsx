import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';

import logo from '../assets/logo.png';

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? "text-primary font-medium" : "text-slate-600 hover:text-primary transition-colors";
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('lang', lng);
    setLangMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-background-light/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 transition-transform hover:scale-105 duration-300">
            <img src={logo} alt="Mauri-Alpha" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-bold text-xl tracking-tight text-slate-900">Mauri-Alpha</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center space-x-8 rtl:space-x-reverse">
              <Link to="/" className={`text-sm ${isActive('/')}`}>{t('nav.home')}</Link>
              <Link to="/about" className={`text-sm ${isActive('/about')}`}>{t('nav.about')}</Link>
              <Link to="/services" className={`text-sm ${isActive('/services')}`}>{t('nav.services')}</Link>
              <Link to="/projects" className={`text-sm ${isActive('/projects')}`}>{t('nav.projects')}</Link>
            </div>

            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors text-sm font-medium"
                aria-label="Language"
              >
                <Globe size={18} />
                <span>{i18n.language === 'ar' ? 'العربية' : 'EN'}</span>
              </button>
              {langMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                  <div className="absolute top-full mt-1 end-0 py-1 bg-white rounded-lg shadow-lg border border-slate-200 min-w-[120px] z-20">
                    <button
                      onClick={() => changeLanguage('en')}
                      className={`block w-full text-start px-4 py-2 text-sm hover:bg-slate-50 ${i18n.language === 'en' ? 'text-primary font-medium' : 'text-slate-700'}`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => changeLanguage('ar')}
                      className={`block w-full text-start px-4 py-2 text-sm hover:bg-slate-50 ${i18n.language === 'ar' ? 'text-primary font-medium' : 'text-slate-700'}`}
                    >
                      العربية
                    </button>
                  </div>
                </>
              )}
            </div>

            <Link
              to="/contact"
              className="px-4 py-2 rounded bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
            >
              {t('nav.contactUs')}
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                aria-label="Language"
              >
                <Globe size={20} />
              </button>
              {langMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                  <div className="absolute top-full mt-1 end-0 py-1 bg-white rounded-lg shadow-lg border border-slate-200 min-w-[120px] z-20">
                    <button onClick={() => changeLanguage('en')} className="block w-full text-start px-4 py-2 text-sm hover:bg-slate-50">English</button>
                    <button onClick={() => changeLanguage('ar')} className="block w-full text-start px-4 py-2 text-sm hover:bg-slate-50">العربية</button>
                  </div>
                </>
              )}
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-primary focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background-light border-b border-slate-200">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link to="/" className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === '/' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`} onClick={() => setIsOpen(false)}>
              {t('nav.home')}
            </Link>
            <Link to="/about" className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === '/about' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`} onClick={() => setIsOpen(false)}>
              {t('nav.about')}
            </Link>
            <Link to="/services" className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === '/services' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`} onClick={() => setIsOpen(false)}>
              {t('nav.services')}
            </Link>
            <Link to="/projects" className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === '/projects' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`} onClick={() => setIsOpen(false)}>
              {t('nav.projects')}
            </Link>
            <Link to="/contact" className="block w-full text-start px-3 py-2 rounded-md text-base font-medium text-white bg-primary hover:bg-primary-dark mt-4" onClick={() => setIsOpen(false)}>
              {t('nav.contactUs')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
