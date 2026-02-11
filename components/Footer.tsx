import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-light border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col md:items-start items-center gap-2">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white font-bold text-xs">M</div>
                <span className="font-bold text-lg text-slate-900">Mauri-Alpha</span>
            </div>
            <p className="text-slate-500 text-sm md:max-w-xs text-center md:text-left">
                Building the future of the web, one line of code at a time.
            </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 text-center md:text-left">
            <div>
                <h4 className="font-semibold text-slate-900 mb-2">Company</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                    <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                    <li><Link to="/contact" className="hover:text-primary transition-colors">Our Team</Link></li>
                    <li><Link to="/contact" className="hover:text-primary transition-colors">Careers</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-slate-900 mb-2">Services</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                    <li><Link to="/services" className="hover:text-primary transition-colors">Web Development</Link></li>
                    <li><Link to="/services" className="hover:text-primary transition-colors">Mobile Apps</Link></li>
                    <li><Link to="/services" className="hover:text-primary transition-colors">Cloud Solutions</Link></li>
                </ul>
            </div>
             <div>
                <h4 className="font-semibold text-slate-900 mb-2">Contact</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                    <li className="flex items-center gap-2 justify-center md:justify-start">
                        <Mail size={14} /> hello@mauri-alpha.com
                    </li>
                    <li className="flex items-center gap-2 justify-center md:justify-start">
                         +1 (555) 123-4567
                    </li>
                    <li className="flex gap-4 mt-2 justify-center md:justify-start">
                         <a href="#" className="text-slate-400 hover:text-primary"><Linkedin size={18} /></a>
                         <a href="#" className="text-slate-400 hover:text-primary"><Twitter size={18} /></a>
                         <a href="#" className="text-slate-400 hover:text-primary"><Github size={18} /></a>
                    </li>
                </ul>
            </div>
        </div>
      </div>
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
         <p>© 2023 Mauri-Alpha Inc. All rights reserved.</p>
         <div className="flex space-x-6 mt-4 md:mt-0">
             <Link to="#" className="hover:text-primary">Privacy Policy</Link>
             <Link to="#" className="hover:text-primary">Terms of Service</Link>
         </div>
       </div>
    </footer>
  );
};

export default Footer;