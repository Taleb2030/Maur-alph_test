import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Layout, Monitor, Database, Wrench, Sparkles } from 'lucide-react';
import { IMAGES } from '../constants';

const Home: React.FC = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({ hero: true });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sectionIds = ['hero', 'welcome', 'services', 'stats', 'cta'];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible((v) => ({ ...v, [id]: true }));
            }
          },
          { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const services = [
    { icon: Layout, titleKey: 'home.websiteDevelopment', descKey: 'home.websiteDevelopmentDesc', delay: 0 },
    { icon: Monitor, titleKey: 'home.webApplications', descKey: 'home.webApplicationsDesc', delay: 100 },
    { icon: Database, titleKey: 'home.backendSystems', descKey: 'home.backendSystemsDesc', delay: 200 },
    { icon: Wrench, titleKey: 'home.maintenanceSupport', descKey: 'home.maintenanceSupportDesc', delay: 300 },
  ];

  const stats = [
    { value: '50+', labelKey: 'home.projectsDelivered', delay: 0 },
    { value: '99%', labelKey: 'home.clientSatisfaction', delay: 100 },
    { value: '24/7', labelKey: 'home.supportAvailable', delay: 200 },
    { value: '5+', labelKey: 'home.yearsExperience', delay: 300 },
  ];

  return (
    <>
      {/* Hero Section - Programming / software engineering vibe */}
      <section
        id="hero"
        className="relative min-h-[90vh] flex items-center overflow-hidden"
      >
        {/* Background: code on monitor - software engineering */}
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${IMAGES.HOME_HERO_BG})` }}
        />
        {/* Soft overlay - keeps image visible, good for text */}
        <div className="absolute inset-0 -z-10 bg-slate-900/40" />
        {/* Indigo/purple gradient - tech brand feel */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/25 via-transparent to-accent/20" />
        {/* Subtle gradient for depth */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-slate-900/15 to-slate-900/45" />
        {/* Subtle grid overlay - code/IDE aesthetic */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white/95 text-sm font-semibold mb-6 backdrop-blur-sm transition-all duration-700 ${
                isVisible['hero'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0ms' }}
            >
              <Sparkles size={16} className="animate-pulse" />
              {t('home.badge')}
            </div>

            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 transition-all duration-700 ${
                isVisible['hero'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              {t('home.heroTitle')}{' '}
              <span className="text-indigo-300">{t('home.heroHighlight')}</span> {t('home.heroTitleEnd')}
            </h1>

            <p
              className={`text-lg text-slate-200 leading-relaxed mb-10 transition-all duration-700 ${
                isVisible['hero'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              {t('home.heroSubtitle')}
            </p>

            <div
              className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 ${
                isVisible['hero'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <Link
                to="/projects"
                className="group px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 w-full sm:w-auto"
              >
                {t('home.viewOurWork')}
                <ArrowRight size={20} className="inline ms-2 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl bg-white/15 border-2 border-white/30 text-white font-semibold text-lg hover:bg-white/25 backdrop-blur-sm transition-all duration-300 w-full sm:w-auto"
              >
                {t('home.contactUs')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section
        id="welcome"
        className={`py-24 bg-white transition-all duration-700 ${
          isVisible['welcome'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t('home.welcomeTitle')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t('home.welcomeText')}
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services" className="py-24 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex flex-col md:flex-row justify-between items-end mb-16 transition-all duration-700 ${
              isVisible['services'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t('home.ourExpertise')}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">{t('home.servicesTitle')}</h2>
            </div>
            <Link
              to="/services"
              className="hidden md:flex items-center text-primary font-semibold hover:text-primary-dark transition-colors group mt-4 md:mt-0"
            >
              {t('home.viewAllServices')}
              <ArrowRight size={20} className="ms-2 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.titleKey}
                className={`group bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2 ${
                  isVisible['services'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${service.delay}ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300">
                  <service.icon size={26} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {t(service.titleKey)}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {t(service.descKey)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link
              to="/services"
              className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors"
            >
              {t('home.viewAllServices')} <ArrowRight size={20} className="ms-2 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div
                key={stat.labelKey}
                className={`text-center p-6 rounded-2xl hover:bg-slate-50/80 transition-all duration-500 ${
                  isVisible['stats'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${stat.delay}ms` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-slate-500 font-medium">{t(stat.labelKey)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="relative py-24 bg-gradient-to-br from-background-dark via-primary-dark/90 to-background-dark text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#7c3aed20_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#4f46e530_0%,_transparent_50%)]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>

        <div
          className={`relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-700 ${
            isVisible['cta'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('home.ctaTitle')}</h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            {t('home.ctaSubtitle')}
          </p>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 rounded-xl bg-white text-primary font-semibold text-lg hover:bg-slate-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            {t('home.contactUsToday')}
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
