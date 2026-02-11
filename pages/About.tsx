import React from 'react';
import { Lightbulb, ShieldCheck, Users } from 'lucide-react';
import { IMAGES } from '../constants';

const About: React.FC = () => {
  return (
    <>
      {/* Header */}
      <header className="relative pt-20 pb-24 lg:pt-32 lg:pb-36 bg-background-light overflow-hidden">
         <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#136dec_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.05]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
            About <span className="text-primary">Mauri-Alpha</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 leading-relaxed">
            We are engineering the future of digital experiences. A team dedicated to building robust software that scales with your ambition.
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
                        alt="Team collaboration" 
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                </div>

                <div className="space-y-12">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-8 h-[2px] bg-primary rounded-full"></span>
                            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Who we are</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Architects of Modern Software</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Mauri-Alpha is a premier software engineering firm rooted in technical excellence. We don't just write code; we solve complex business problems through elegant, scalable technology. Our journey began with a simple belief: that quality software is the backbone of modern enterprise.
                        </p>
                    </div>
                     <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-8 h-[2px] bg-primary rounded-full"></span>
                            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Mission</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Empowering Growth Through Code</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Our mission is to deliver high-impact digital solutions that drive efficiency and innovation. We strive to be more than a vendor; we aim to be a strategic partner in your digital transformation, ensuring every line of code contributes to your long-term success.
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
                  <span className="text-primary font-semibold text-sm uppercase tracking-wider">Core Principles</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Our Values</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Value 1 */}
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-100 group">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <ShieldCheck size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">Uncompromising Quality</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                          We believe in writing clean, maintainable, and efficient code. Quality isn't an afterthought; it's embedded in our development lifecycle from day one.
                      </p>
                  </div>
                   {/* Value 2 */}
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-100 group">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <Lightbulb size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">Driven by Innovation</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                          We stay ahead of the curve, constantly exploring new frameworks and methodologies to provide you with cutting-edge solutions that last.
                      </p>
                  </div>
                   {/* Value 3 */}
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-100 group">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <Users size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">True Collaboration</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                          We view our clients as partners. Through transparent communication and agile workflows, we build products that truly reflect your vision.
                      </p>
                  </div>
              </div>
          </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <span className="text-primary font-semibold text-sm uppercase tracking-wider">The Experts</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Meet Our Team</h2>
                  <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                      A dedicated duo of passionate engineers committed to solving your toughest challenges.
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-background-light p-6 rounded-xl border border-slate-100">
                      <img src={IMAGES.TEAM_1} alt="Taleb Chrif" className="w-24 h-24 rounded-full object-cover shadow-md ring-4 ring-white" />
                      <div className="text-center sm:text-left">
                          <h3 className="text-xl font-bold text-slate-900">Taleb Chrif</h3>
                          <p className="text-primary font-medium text-sm mb-2">Front-end Engineer</p>
                          <p className="text-slate-600 text-sm leading-relaxed">
                              A pixel-perfectionist with a deep love for React and modern UI/UX principles. Taleb ensures every user interaction is smooth and intuitive.
                          </p>
                      </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-background-light p-6 rounded-xl border border-slate-100">
                      <img src={IMAGES.TEAM_2} alt="Ali Beyah" className="w-24 h-24 rounded-full object-cover shadow-md ring-4 ring-white" />
                      <div className="text-center sm:text-left">
                          <h3 className="text-xl font-bold text-slate-900">Ali Beyah</h3>
                          <p className="text-primary font-medium text-sm mb-2">Back-end Engineer</p>
                          <p className="text-slate-600 text-sm leading-relaxed">
                             The architect behind the scenes. Ali specializes in building secure, high-performance APIs and database structures that power complex applications.
                          </p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Tech Stack */}
       <section className="py-20 bg-background-light">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="mb-12">
                   <h2 className="text-3xl font-bold text-slate-900">Our Tech Stack</h2>
                   <p className="mt-2 text-slate-600">Tools we use to build the future.</p>
               </div>
               
               <div className="space-y-8">
                   <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center gap-6">
                       <div className="w-full md:w-32 flex-shrink-0">
                           <h3 className="text-lg font-semibold text-slate-900">Frontend</h3>
                       </div>
                       <div className="flex flex-wrap gap-3">
                           {['React', 'Vue.js', 'Tailwind CSS', 'HTML5', 'JavaScript (ES6+)', 'TypeScript'].map(tech => (
                               <span key={tech} className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-sm font-medium">{tech}</span>
                           ))}
                       </div>
                   </div>
                   
                   <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center gap-6">
                       <div className="w-full md:w-32 flex-shrink-0">
                           <h3 className="text-lg font-semibold text-slate-900">Backend</h3>
                       </div>
                       <div className="flex flex-wrap gap-3">
                           {['Node.js', 'Python', 'FastAPI', 'Express'].map(tech => (
                               <span key={tech} className="px-3 py-1 bg-green-50 text-green-700 rounded text-sm font-medium">{tech}</span>
                           ))}
                       </div>
                   </div>

                    <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center gap-6">
                       <div className="w-full md:w-32 flex-shrink-0">
                           <h3 className="text-lg font-semibold text-slate-900">Database & Ops</h3>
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