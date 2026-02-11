import React from 'react';
import { Mail, Phone, MapPin, CheckCircle2, MessageSquare, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-background-light min-h-screen">
      <header className="pt-16 pb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact Us</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto px-4">
              Have a project in mind? We'd love to hear from you. Let's build something scalable and robust together.
          </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Info */}
              <div className="lg:col-span-1 space-y-8">
                  {/* Contact Details Card */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                      <h3 className="text-xl font-bold text-slate-900 mb-6">Get in touch</h3>
                      
                      <div className="space-y-6">
                          <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary flex items-center justify-center flex-shrink-0">
                                  <Phone size={20} />
                              </div>
                              <div>
                                  <p className="text-sm font-medium text-slate-500">Phone</p>
                                  <p className="text-slate-900 font-semibold">+222 20 30 46 83</p>
                                  <p className="text-xs text-slate-400">Mon-Fri from 8am to 5pm</p>
                              </div>
                          </div>

                          <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary flex items-center justify-center flex-shrink-0">
                                  <Mail size={20} />
                              </div>
                              <div>
                                  <p className="text-sm font-medium text-slate-500">Email</p>
                                  <p className="text-slate-900 font-semibold">contact@mauri-alpha.com</p>
                                  <p className="text-xs text-slate-400">For general inquiries</p>
                              </div>
                          </div>

                          <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary flex items-center justify-center flex-shrink-0">
                                  <MapPin size={20} />
                              </div>
                              <div>
                                  <p className="text-sm font-medium text-slate-500">Office</p>
                                  <p className="text-slate-900 font-semibold">Nouakchott, Mauritania</p>
                                  <p className="text-xs text-slate-400">Come say hello</p>
                              </div>
                          </div>
                      </div>

                      <div className="mt-8 pt-8 border-t border-slate-100">
                           <p className="text-sm font-medium text-slate-500 mb-4">Quick Chat</p>
                           <div className="grid grid-cols-2 gap-3">
                               <button className="flex items-center justify-center gap-2 py-2 px-4 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-sm font-medium transition-colors">
                                   WhatsApp
                               </button>
                               <button className="flex items-center justify-center gap-2 py-2 px-4 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-sm font-medium transition-colors">
                                   Telegram
                               </button>
                           </div>
                      </div>
                  </div>

                  {/* Why Choose Us */}
                  <div className="bg-blue-50 rounded-xl p-8 border border-blue-100">
                       <h3 className="text-lg font-bold text-slate-900 mb-4">Why choose Mauri-Alpha?</h3>
                       <ul className="space-y-4">
                           <li className="flex gap-3">
                               <CheckCircle2 size={20} className="text-primary flex-shrink-0" />
                               <span className="text-sm text-slate-700">Custom enterprise software solutions tailored to your workflow.</span>
                           </li>
                           <li className="flex gap-3">
                               <CheckCircle2 size={20} className="text-primary flex-shrink-0" />
                               <span className="text-sm text-slate-700">Agile methodology ensuring rapid delivery and flexibility.</span>
                           </li>
                           <li className="flex gap-3">
                               <CheckCircle2 size={20} className="text-primary flex-shrink-0" />
                               <span className="text-sm text-slate-700">Dedicated local support team based in Mauritania.</span>
                           </li>
                       </ul>
                  </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-2">
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 sm:p-10">
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">Send us a message</h2>
                      <p className="text-slate-600 mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>

                      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                  <input 
                                    type="text" 
                                    id="name" 
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder-slate-400"
                                    placeholder="John Doe"
                                  />
                              </div>
                              <div>
                                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                  <input 
                                    type="email" 
                                    id="email" 
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder-slate-400"
                                    placeholder="john@example.com"
                                  />
                              </div>
                          </div>

                          <div>
                              <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                              <select 
                                id="subject" 
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-600"
                              >
                                  <option>General Inquiry</option>
                                  <option>Project Proposal</option>
                                  <option>Technical Support</option>
                                  <option>Partnership</option>
                              </select>
                          </div>

                          <div>
                              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                              <textarea 
                                id="message" 
                                rows={6} 
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder-slate-400 resize-none"
                                placeholder="Tell us about your project requirements..."
                              ></textarea>
                          </div>

                          <button 
                            type="submit" 
                            className="w-full bg-primary text-white font-semibold py-4 rounded-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                          >
                              Send Message <Send size={18} />
                          </button>
                      </form>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Contact;