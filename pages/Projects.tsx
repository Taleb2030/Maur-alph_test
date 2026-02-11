import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../constants';

const projects = [
    {
        title: "Corporate Business Website",
        description: "A responsive, high-performance site for a Fortune 500 firm. We focused on accessibility and load speed optimization to serve a global audience seamlessly.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        image: IMAGES.PROJECT_CORP
    },
    {
        title: "Analytics Dashboard",
        description: "Real-time data visualization tool processing millions of records. Designed to provide actionable insights for C-level executives through intuitive charts.",
        tags: ["React", "D3.js", "Python"],
        image: IMAGES.PROJECT_ANALYTICS
    },
    {
        title: "E-Commerce Platform",
        description: "Scalable marketplace supporting multi-vendor transactions. Features include dynamic inventory management, secure payments, and AI-driven recommendations.",
        tags: ["Next.js", "Stripe", "PostgreSQL"],
        image: IMAGES.PROJECT_ECOMM
    },
    {
        title: "Custom CMS",
        description: "Tailored content management solution for a major media publisher. Streamlines editorial workflows with drag-and-drop builders and advanced permission controls.",
        tags: ["Vue.js", "Laravel", "Redis"],
        image: IMAGES.PROJECT_CMS
    },
    {
        title: "Secure API Backend",
        description: "Banking-grade REST API architecture with OAuth2 implementation. Ensuring data integrity and millisecond response times for financial transactions.",
        tags: ["Node.js", "Express", "MongoDB"],
        image: IMAGES.PROJECT_API
    },
    {
        title: "Portfolio Website",
        description: "Creative showcase platform for digital artists. Leveraging 3D web technologies to create an immersive, interactive gallery experience.",
        tags: ["Three.js", "WebGL", "React"],
        image: IMAGES.PROJECT_PORTFOLIO
    }
];

const Projects: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <header className="py-20 bg-background-light text-center relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -z-10 w-full h-full opacity-30">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl mix-blend-multiply animate-pulse"></div>
             <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl mix-blend-multiply animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
                Our <span className="text-primary">Projects</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-slate-600">
                 A showcase of engineering excellence. Explore how we transform complex challenges into elegant, high-performance software solutions.
            </p>
        </div>
      </header>

      {/* Grid */}
      <section className="py-12 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
              {/* Filters */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                  <button className="px-6 py-2 rounded-full bg-primary text-white text-sm font-medium shadow-md shadow-primary/25">All Work</button>
                  {['Web Apps', 'Mobile', 'Enterprise'].map(filter => (
                      <button key={filter} className="px-6 py-2 rounded-full bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 text-sm font-medium transition-colors">
                          {filter}
                      </button>
                  ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projects.map((project, index) => (
                      <article key={index} className="group flex flex-col bg-white rounded-xl shadow-sm hover:shadow-xl hover:shadow-primary/10 border border-slate-200 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden h-full">
                          <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                          <div className="flex-1 p-6 flex flex-col">
                              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                              <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
                                  {project.description}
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
                Have a project in mind?
               </h2>
               <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                 We're always excited to collaborate on new ideas. Whether you have a detailed specification or just a concept, let's talk about how we can help.
               </p>
               <div className="flex justify-center gap-4">
                   <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-primary-dark shadow-lg shadow-primary/25 transition-all">
                       Start a project
                   </Link>
                   <Link to="/services" className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-transparent hover:bg-slate-50 transition-all">
                       View Services
                   </Link>
               </div>
          </div>
      </section>
    </>
  );
};

export default Projects;