import React from 'react';
import { useTranslation } from 'react-i18next';
import { Lightbulb, ShieldCheck, Users } from 'lucide-react';
import { IMAGES } from '../constants';

import talebAvatar from '../assets/Taleb-Avatar.png';
import aliAvatar from '../assets/Ali-Avatar.png';

const About: React.FC = () => {
  const { t } = useTranslation();
  return (
    <>
      <header className="relative pt-20 pb-24 lg:pt-32 lg:pb-36 bg-background-light overflow-hidden">
         <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#136dec_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.05]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
            {t('about.title')}
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 leading-relaxed">
            {t('about.subtitle')}
          </p>
        </div>
      </header>

      {/* Identity Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-primary/10 aspect-[4/3] group">
                    <img 
                        src={IMAGES.ABOUT_HERO} 
                        alt={t('about.teamCollaboration')} 
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                </div>

                <div className="space-y-12">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-8 h-[2px] bg-primary rounded-full"></span>
                            <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t('about.whoWeAre')}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('about.architectsTitle')}</h2>
                        <p className="text-slate-600 leading-relaxed">
                            {t('about.architectsText')}
                        </p>
                    </div>
                     <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-8 h-[2px] bg-primary rounded-full"></span>
                            <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t('about.ourMission')}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('about.missionTitle')}</h2>
                        <p className="text-slate-600 leading-relaxed">
                            {t('about.missionText')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t('about.corePrinciples')}</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">{t('about.ourValues')}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-100 group">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <ShieldCheck size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{t('about.qualityTitle')}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{t('about.qualityText')}</p>
                  </div>
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-100 group">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <Lightbulb size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{t('about.innovationTitle')}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{t('about.innovationText')}</p>
                  </div>
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-100 group">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <Users size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{t('about.collaborationTitle')}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{t('about.collaborationText')}</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t('about.theExperts')}</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">{t('about.meetTeam')}</h2>
                  <p className="mt-4 text-slate-600 max-w-2xl mx-auto">{t('about.meetTeamDesc')}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-background-light p-6 rounded-xl border border-slate-100">
                      <img src={talebAvatar} alt="Taleb Cherif" className="w-24 h-24 rounded-full object-cover shadow-md ring-4 ring-white" />
                      <div className="text-center sm:text-start">
                          <h3 className="text-xl font-bold text-slate-900">Taleb Cherif</h3>
                          <p className="text-primary font-medium text-sm mb-2">{t('about.frontendEngineer')}</p>
                          <p className="text-slate-600 text-sm leading-relaxed">{t('about.talebBio')}</p>
                      </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-background-light p-6 rounded-xl border border-slate-100">
                      <img src={aliAvatar} alt="Ali Beyah" className="w-24 h-24 rounded-full object-cover shadow-md ring-4 ring-white" />
                      <div className="text-center sm:text-start">
                          <h3 className="text-xl font-bold text-slate-900">Ali Beyah</h3>
                          <p className="text-primary font-medium text-sm mb-2">{t('about.backendEngineer')}</p>
                          <p className="text-slate-600 text-sm leading-relaxed">{t('about.aliBio')}</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Tech Stack */}
       <section className="py-20 bg-background-light">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="mb-12">
                   <h2 className="text-3xl font-bold text-slate-900">{t('about.techStackTitle')}</h2>
                   <p className="mt-2 text-slate-600">{t('about.techStackSubtitle')}</p>
               </div>
               
               <div className="space-y-8">
                   <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center gap-6">
                       <div className="w-full md:w-32 flex-shrink-0">
                           <h3 className="text-lg font-semibold text-slate-900">{t('about.frontend')}</h3>
                       </div>
                       <div className="flex flex-wrap gap-3">
                           {['React', 'Vue.js', 'Tailwind CSS', 'HTML5', 'JavaScript (ES6+)', 'TypeScript'].map(tech => (
                               <span key={tech} className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-sm font-medium">{tech}</span>
                           ))}
                       </div>
                   </div>
                   
                   <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center gap-6">
                       <div className="w-full md:w-32 flex-shrink-0">
                           <h3 className="text-lg font-semibold text-slate-900">{t('about.backend')}</h3>
                       </div>
                       <div className="flex flex-wrap gap-3">
                           {['Node.js', 'Python', 'FastAPI', 'Express'].map(tech => (
                               <span key={tech} className="px-3 py-1 bg-green-50 text-green-700 rounded text-sm font-medium">{tech}</span>
                           ))}
                       </div>
                   </div>

                    <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center gap-6">
                       <div className="w-full md:w-32 flex-shrink-0">
                           <h3 className="text-lg font-semibold text-slate-900">{t('about.databaseOps')}</h3>
                       </div>
                       <div className="flex flex-wrap gap-3">
                           {['PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Git'].map(tech => (
                               <span key={tech} className="px-3 py-1 bg-orange-50 text-orange-700 rounded text-sm font-medium">{tech}</span>
                           ))}
                       </div>
                   </div>
               </div>
           </div>
       </section>
    </>
  );
};

export default About;