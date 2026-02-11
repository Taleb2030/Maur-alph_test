import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Layout, Layers, Server, Shield } from 'lucide-react';
import { IMAGES } from '../constants';

const Services: React.FC = () => {
  return (
    <>
      <header className="py-20 bg-background-light text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-primary text-xs font-semibold uppercase tracking-wide mb-6">
                Engineering Excellence
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Services</h1>
             <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                We build the digital foundations for tomorrow's market leaders. From robust backend systems to stunning frontend experiences.
            </p>
        </div>
      </header>

      {/* Service 1: Website Development */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                        <img src={IMAGES.SERVICE_WEBDEV} alt="Website Development" className="w-full h-auto" />
                        <div className="absolute bottom-6 right-6 w-16 h-16 bg-white rounded-lg flex items-center justify-center text-primary shadow-lg">
                            <Layout size={32} />
                        </div>
                    </div>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Website Development</h2>
                    <h3 className="text-primary font-medium text-lg mb-6">High-performance marketing sites.</h3>
                    <p className="text-slate-600 leading-relaxed mb-8">
                        Your website is often the first touchpoint for potential customers. We craft pixel-perfect, highly responsive websites that not only look stunning but are engineered for speed, accessibility, and conversion. Our approach ensures your brand story is told effectively across all devices.
                    </p>
                    
                    <div className="bg-background-light rounded-xl p-8">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">What We Deliver</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {['SEO Optimization', 'Responsive Design', 'CMS Integration', 'Custom Animation'].map(item => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 size={20} className="text-primary" />
                                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

       {/* Service 2: Web Applications */}
      <section className="py-20 bg-background-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 bg-white p-8 sm:p-12">
                       {/* Abstract representation of a dashboard */}
                       <div className="bg-slate-100 rounded-lg p-4 mb-4">
                           <div className="flex justify-between items-center mb-6">
                                <div className="h-4 w-24 bg-slate-300 rounded"></div>
                                <div className="h-4 w-4 bg-slate-300 rounded-full"></div>
                           </div>
                           <div className="flex items-end space-x-2 h-40">
                               <div className="w-1/6 bg-blue-200 rounded-t h-[40%]"></div>
                               <div className="w-1/6 bg-blue-300 rounded-t h-[70%]"></div>
                               <div className="w-1/6 bg-primary rounded-t h-[50%]"></div>
                               <div className="w-1/6 bg-blue-400 rounded-t h-[80%]"></div>
                               <div className="w-1/6 bg-blue-200 rounded-t h-[60%]"></div>
                               <div className="w-1/6 bg-primary rounded-t h-[90%]"></div>
                           </div>
                       </div>
                       <div className="absolute top-6 left-6 w-16 h-16 bg-white rounded-lg flex items-center justify-center text-primary shadow-lg border border-slate-100">
                            <Layers size={32} />
                        </div>
                    </div>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Web Applications</h2>
                    <h3 className="text-primary font-medium text-lg mb-6">Complex logic, simple interfaces.</h3>
                    <p className="text-slate-600 leading-relaxed mb-8">
                        We transform complex business requirements into intuitive, powerful web applications. Whether you need a customer portal, an internal tool, or a SaaS product, we leverage modern frameworks to build software that scales with your ambition and delights your users.
                    </p>
                    
                    <div className="bg-white rounded-xl p-8 border border-slate-200">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">What We Deliver</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {['React/Vue Frontends', 'SaaS Development', 'User Dashboards', 'Real-time Data'].map(item => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 size={20} className="text-primary" />
                                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Service 3: Backend Systems */}
       <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                        <img src={IMAGES.SERVICE_BACKEND} alt="Backend Systems" className="w-full h-auto" />
                        <div className="absolute bottom-6 right-6 w-16 h-16 bg-white rounded-lg flex items-center justify-center text-primary shadow-lg">
                            <Server size={32} />
                        </div>
                    </div>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Backend Systems</h2>
                    <h3 className="text-primary font-medium text-lg mb-6">The engine driving your business.</h3>
                    <p className="text-slate-600 leading-relaxed mb-8">
                        Invisible to the user but critical to the business. We architect robust backend systems that handle heavy loads, secure sensitive data, and integrate seamlessly with third-party services. Our solutions are built for stability, security, and future scalability.
                    </p>
                    
                    <div className="bg-background-light rounded-xl p-8">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">What We Deliver</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {['API Development', 'Database Design', 'Cloud Infrastructure', 'Security Audits'].map(item => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 size={20} className="text-primary" />
                                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Maintenance Section (Dark) */}
      <section className="py-20 bg-background-dark text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                  <div className="lg:w-1/2">
                      <div className="flex items-center gap-2 mb-4">
                          <Shield size={20} className="text-primary" />
                          <span className="text-primary font-bold text-sm uppercase tracking-wider">Long-term Partnership</span>
                      </div>
                      <h2 className="text-3xl font-bold mb-6">Maintenance & Support</h2>
                      <p className="text-slate-400 leading-relaxed mb-8">
                          Software isn't static; it requires care to stay secure and efficient. We provide ongoing support packages to ensure your digital assets remain available, updated, and bug-free, giving you peace of mind to focus on your core business.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                              </div>
                              <span className="text-sm font-medium">24/7 Monitoring</span>
                          </div>
                          <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              </div>
                              <span className="text-sm font-medium">Bug Fixes</span>
                          </div>
                           <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                              </div>
                              <span className="text-sm font-medium">Performance Tuning</span>
                          </div>
                           <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                              </div>
                              <span className="text-sm font-medium">Version Upgrades</span>
                          </div>
                      </div>
                  </div>
                  <div className="lg:w-1/2 relative">
                      <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10">
                          <img src={IMAGES.SERVICE_SUPPORT} alt="Support Team" className="w-full h-auto opacity-80" />
                          <div className="absolute bottom-8 left-8 bg-white p-4 rounded-lg shadow-lg">
                               <div className="flex items-center gap-3">
                                   <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                   <div>
                                       <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Status</div>
                                       <div className="text-slate-900 font-bold text-sm">Systems Operational</div>
                                   </div>
                               </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h2>
              <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
                  Let's discuss how we can help you build the perfect solution for your business needs. Our team is ready to bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <Link to="/contact" className="px-8 py-4 rounded-lg bg-white text-primary font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl">
                      Contact us today
                  </Link>
                  <Link to="/projects" className="px-8 py-4 rounded-lg bg-blue-600 border border-blue-500 text-white font-semibold text-lg hover:bg-blue-700 transition-all">
                      View Portfolio
                  </Link>
              </div>
         </div>
      </section>
    </>
  );
};

export default Services;