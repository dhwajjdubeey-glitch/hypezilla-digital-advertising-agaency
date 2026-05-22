import { PageTransition } from "../components/PageTransition";
import { motion } from "motion/react";
import { Shield, Zap, Heart } from "lucide-react";

export default function About() {
  const founders = [
    {
      name: "Dhwaj Dubey",
      role: "Co-Founder & Tech Lead",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400", // Placeholder
      bio: "Visionary leader with a passion for futuristic UI/UX and scalable tech solutions."
    },
    {
      name: "Himanshu Verma",
      role: "Co-Founder & Growth Head",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400", // Placeholder
      bio: "Marketing strategist dedicated to data-driven growth and high-converting campaigns."
    }
  ];

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6 leading-tight">
              We Are Building The <span className="text-gradient">Future</span> Of Marketing.
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              HypeZilla isn't just another agency. We are a digital powerhouse located in Mathura, UP, dedicated to crafting premium, cinematic digital experiences that not only look futuristic but drive massive revenue.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We believe in the intersection of high-end design, advanced motion graphics, and ruthlessly effective performance marketing.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden relative glass border-primary/20">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Team working"
                className="object-cover w-full h-full opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 blur-[50px] rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 blur-[60px] rounded-full" />
          </motion.div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Innovation", text: "Always adopting the latest tech to stay ahead." },
              { icon: Shield, title: "Integrity", text: "Transparent reporting and honest partnerships." },
              { icon: Heart, title: "Craftsmanship", text: "Obsessive attention to UI/UX and detail." }
            ].map((value, i) => (
              <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: i * 0.1 }}
                 className="glass p-8 rounded-3xl text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Founders */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Meet The <span className="text-gradient">Founders</span></h2>
            <p className="text-gray-400">The visionaries behind HypeZilla.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {founders.map((founder, i) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="group"
              >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-6 relative glass">
                  <img 
                    src={founder.image} 
                    alt={founder.name}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                     <h3 className="text-2xl font-heading font-bold">{founder.name}</h3>
                     <p className="text-secondary">{founder.role}</p>
                  </div>
                </div>
                <p className="text-gray-400 px-2">{founder.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
