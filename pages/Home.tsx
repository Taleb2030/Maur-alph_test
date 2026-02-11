import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layout, Monitor, Database, Wrench } from 'lucide-react';
import { IMAGES } from '../constants';

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32 bg-background-light">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#136dec_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.05]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-primary text-xs font-semibold uppercase tracking-wide mb-6">
                <span className="w-2 h-2 rounded-full bg-primary mr-2"></span> Now accepting new projects
            </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6 max-w-4xl mx-auto">
            We build reliable <span className="text-primary">web applications</span> and digital solutions
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 leading-relaxed mb-10">
            Empowering businesses with scalable backend systems, robust architecture, and cutting-edge frontend experiences tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/projects"
              className="px-8 py-4 rounded-lg bg-primary text-white font-semibold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/25 w-full sm:w-auto"
            >
              View Our Work
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 rounded-lg bg-white border border-slate-200 text-slate-700 font-semibold text-lg hover:bg-slate-50 transition-all w-full sm:w-auto"
            >
              Contact Us
            </Link>
          </div>

           {/* Hero Image */}
           <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
              <div className="aspect-[16/9] overflow-hidden rounded-lg bg-slate-900">
                   <img 
                    src={IMAGES.HOME_MONITOR} 
                    alt="Code on a monitor" 
                    className="w-full h-full object-cover opacity-90"
                   />
              </div>
           </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Welcome to Mauri-Alpha</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
                We are a dedicated team of software engineers passionate about clean code and robust architecture. From startups to enterprise solutions, we turn complex requirements into seamless digital products. Our focus is not just on writing code, but on building lasting partnerships through reliability and technical excellence.
            </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-background-light">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2">Services we provide</h2>
                </div>
                <Link to="/services" className="hidden md:flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                    View all services <ArrowRight size={20} className="ml-2" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Service 1 */}
                <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center mb-6">
                        <Layout size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Website Development</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        Custom, responsive websites built with modern frameworks to ensure speed, accessibility, and SEO performance.
                    </p>
                </div>

                 {/* Service 2 */}
                <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center mb-6">
                        <Monitor size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Web Applications</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        Powerful Single Page Applications (SPAs) and complex interfaces designed for high interactivity and user engagement.
                    </p>
                </div>

                 {/* Service 3 */}
                <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center mb-6">
                        <Database size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Backend Systems</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        Secure API development, database architecture, and cloud integration to power the logic behind your business.
                    </p>
                </div>

                 {/* Service 4 */}
                <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center mb-6">
                         <Wrench size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Maintenance & Support</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        Ongoing monitoring, updates, and optimization to keep your digital assets secure and running smoothly 24/7.
                    </p>
                </div>
            </div>
            
            <div className="mt-8 text-center md:hidden">
                 <Link to="/services" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                    View all services <ArrowRight size={20} className="ml-2" />
                </Link>
            </div>
         </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-20 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
                  <div className="p-4">
                      <div className="text-4xl font-bold text-slate-900 mb-2">50+</div>
                      <div className="text-sm text-slate-500">Projects Delivered</div>
                  </div>
                  <div className="p-4">
                      <div className="text-4xl font-bold text-slate-900 mb-2">99%</div>
                      <div className="text-sm text-slate-500">Client Satisfaction</div>
                  </div>
                  <div className="p-4">
                      <div className="text-4xl font-bold text-slate-900 mb-2">24/7</div>
                      <div className="text-sm text-slate-500">Support Available</div>
                  </div>
                  <div className="p-4">
                      <div className="text-4xl font-bold text-slate-900 mb-2">5+</div>
                      <div className="text-sm text-slate-500">Years Experience</div>
                  </div>
              </div>
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 opacity-50"></div>
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl font-bold mb-6">Ready to start your project?</h2>
              <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
                  Let's discuss how we can help you achieve your business goals with our custom engineering solutions.
              </p>
              <Link to="/contact" className="inline-block px-8 py-4 rounded-lg bg-primary text-white font-semibold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/25">
                  Contact Us Today
              </Link>
          </div>
      </section>
    </>
  );
};

export default Home;