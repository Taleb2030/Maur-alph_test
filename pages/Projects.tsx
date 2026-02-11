import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IMAGES } from '../constants';

const projectKeys = [
  { titleKey: 'projects.corpTitle', descKey: 'projects.corpDesc', tags: ['HTML5', 'CSS3', 'JavaScript'], image: 'PROJECT_CORP' as const },
  { titleKey: 'projects.analyticsTitle', descKey: 'projects.analyticsDesc', tags: ['React', 'D3.js', 'Python'], image: 'PROJECT_ANALYTICS' as const },
  { titleKey: 'projects.ecommTitle', descKey: 'projects.ecommDesc', tags: ['Next.js', 'Stripe', 'PostgreSQL'], image: 'PROJECT_ECOMM' as const },
  { titleKey: 'projects.cmsTitle', descKey: 'projects.cmsDesc', tags: ['Vue.js', 'Laravel', 'Redis'], image: 'PROJECT_CMS' as const },
  { titleKey: 'projects.apiTitle', descKey: 'projects.apiDesc', tags: ['Node.js', 'Express', 'MongoDB'], image: 'PROJECT_API' as const },
  { titleKey: 'projects.portfolioTitle', descKey: 'projects.portfolioDesc', tags: ['Three.js', 'WebGL', 'React'], image: 'PROJECT_PORTFOLIO' as const },
];

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const projectImages = {
    PROJECT_CORP: IMAGES.PROJECT_CORP,
    PROJECT_ANALYTICS: IMAGES.PROJECT_ANALYTICS,
    PROJECT_ECOMM: IMAGES.PROJECT_ECOMM,
    PROJECT_CMS: IMAGES.PROJECT_CMS,
    PROJECT_API: IMAGES.PROJECT_API,
    PROJECT_PORTFOLIO: IMAGES.PROJECT_PORTFOLIO,
  };

  return (
    <>
      <header className="py-20 bg-background-light text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -z-10 w-full h-full opacity-30">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl mix-blend-multiply animate-pulse"></div>
             <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl mix-blend-multiply animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
                {t('projects.title')}
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-slate-600">
                 {t('projects.subtitle')}
            </p>
        </div>
      </header>

      {/* Grid */}
      <section className="py-12 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
              {/* Filters */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                  <button className="px-6 py-2 rounded-full bg-primary text-white text-sm font-medium shadow-md shadow-primary/25">{t('projects.allWork')}</button>
                  {[t('projects.webApps'), t('projects.mobile'), t('projects.enterprise')].map(filter => (
                      <button key={filter} className="px-6 py-2 rounded-full bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 text-sm font-medium transition-colors">
                          {filter}
                      </button>
                  ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projectKeys.map((project, index) => (
                      <article key={index} className="group flex flex-col bg-white rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/10 border border-slate-200 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden h-full">
                          <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                              <img src={projectImages[project.image]} alt={t(project.titleKey)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                          <div className="flex-1 p-6 flex flex-col">
                              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{t(project.titleKey)}</h3>
                              <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
                                  {t(project.descKey)}
                              </p>
                              <div className="flex flex-wrap gap-2 mt-auto">
                                  {project.tags.map(tag => (
                                      <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-blue-50 text-primary">
                                          {tag}
                                      </span>
                                  ))}
                              </div>
                          </div>
                      </article>
                  ))}
              </div>
          </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white border-t border-slate-200 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
               <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                {t('projects.haveProjectInMind')}
               </h2>
               <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                 {t('projects.projectsCtaText')}
               </p>
               <div className="flex justify-center gap-4">
                   <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-primary-dark shadow-lg shadow-primary/25 transition-all">
                       {t('projects.startProject')}
                   </Link>
                   <Link to="/services" className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-transparent hover:bg-slate-50 transition-all">
                       {t('projects.viewServices')}
                   </Link>
               </div>
          </div>
      </section>
    </>
  );
};

export default Projects;