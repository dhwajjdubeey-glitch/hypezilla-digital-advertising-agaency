import { PageTransition } from "../components/PageTransition";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-heading font-extrabold mb-6"
          >
            Let's Build <span className="text-gradient">Together</span>
          </motion.h1>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.1 }}
             className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Ready to scale your business with cinematic digital experiences? Contact us today.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 sm:p-10 rounded-3xl relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
             
            <h2 className="text-2xl font-heading font-bold mb-8 relative z-10">Send an Inquiry</h2>
            <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => { e.preventDefault(); const t = e.currentTarget; const b = t.querySelector('button'); if(b) { b.textContent = 'Message Sent ✓'; b.classList.add('bg-green-500/20', 'text-green-400'); setTimeout(() => { b.innerHTML = 'Send Message <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send w-5 h-5"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>'; b.classList.remove('bg-green-500/20', 'text-green-400'); t.reset(); }, 3000); } }}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-400">First Name</label>
                  <input required type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-400">Last Name</label>
                  <input required type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">Email Address</label>
                <input required type="email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@company.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">Service Needed</label>
                <div className="relative">
                  <select required className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer">
                    <option value="" className="bg-[#000000]">Select a service</option>
                    <option value="web" className="bg-[#000000]">Website Design</option>
                    <option value="seo" className="bg-[#000000]">SEO</option>
                    <option value="ads" className="bg-[#000000]">Google/Meta Ads</option>
                    <option value="social" className="bg-[#000000]">Social Media Management</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-white/50">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">Message</label>
                <textarea required rows={4} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="submit" className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-primary to-accent-glow rounded-xl font-bold hover:opacity-90 transition-opacity glow-shadow mt-2">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-12"
          >
            <div>
              <h2 className="text-3xl font-heading font-bold mb-8">Contact Information</h2>
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0 text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Office Location</h3>
                    <p className="text-gray-400 leading-relaxed max-w-xs">Near Bank Colony, Ram Nagar, Mathura, Uttar Pradesh, India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0 text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Call/WhatsApp</h3>
                    <p className="text-gray-400">+91 8439922493</p>
                    <p className="text-gray-400">+91 9058221232</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0 text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Email</h3>
                    <p className="text-gray-400">hello@hypezilla.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="glass p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20">
              <h3 className="text-xl font-heading font-bold mb-2">Need an immediate response?</h3>
              <p className="text-gray-400 mb-6">Hit us up on WhatsApp. We reply within minutes.</p>
              <a 
                href="https://wa.me/918439922493"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:bg-[#20BE5A] transition-colors gap-2"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
