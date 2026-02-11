import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Send } from 'lucide-react';

import logo from '../assets/logo.png';

const PHONE = '+222 32 73 04 32';
const WHATSAPP_URL = 'https://wa.me/22232730432';
const TELEGRAM_URL = 'https://t.me/alibyh79';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-background-light border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col md:items-start items-center gap-2">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Mauri-Alpha" className="h-6 w-6 rounded-full object-cover" />
            <span className="font-bold text-lg text-slate-900">Mauri-Alpha</span>
          </div>
          <p className="text-slate-500 text-sm md:max-w-xs text-center md:text-start">
            {t('footer.tagline')}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 text-center md:text-start">
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">{t('footer.company')}</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li><Link to="/about" className="hover:text-primary transition-colors">{t('footer.aboutUs')}</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">{t('footer.ourTeam')}</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">{t('footer.careers')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">{t('footer.services')}</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li><Link to="/services" className="hover:text-primary transition-colors">{t('footer.webDevelopment')}</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">{t('footer.mobileApps')}</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">{t('footer.cloudSolutions')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <MessageCircle size={16} className="flex-shrink-0 text-green-600" />
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" dir="ltr">
                  {PHONE}
                </a>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Send size={16} className="flex-shrink-0 text-sky-500" />
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" dir="ltr">
                  @alibyh79
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
        <p>{t('footer.copyright')}</p>
        <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
          <Link to="#" className="hover:text-primary">{t('footer.privacyPolicy')}</Link>
          <Link to="#" className="hover:text-primary">{t('footer.termsOfService')}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
