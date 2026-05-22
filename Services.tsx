import { useState, useEffect } from "react";
import { PageTransition } from "../components/PageTransition";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const categories = ["All", "Dental Implant Website", "Web App Design", "SEO & Lead Gen", "Meta Ads Campaign"];

  const projects = [
    {
      title: "Shresth Dental Clinic",
      category: "Dental Implant Website",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
      color: "from-primary/20 to-secondary/0"
    },
    {
      title: "FinTech Pro",
      category: "Web App Design",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      color: "from-secondary/20 to-primary/0"
    },
    {
      title: "Orbit Tech",
      category: "SEO & Lead Gen",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      color: "from-primary/20 to-accent-glow/0"
    },
    {
      title: "Neon Sneakers",
      category: "Meta Ads Campaign",
      image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800",
      color: "from-secondary/20 to-accent-glow/0"
    }
  ];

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
            Featured <span className="text-gradient">Projects</span>
          </motion.h1>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.1 }}
             className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            A showcase of our premium digital solutions and successful campaigns.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              whileTap={{ scale: 0.95, backgroundColor: "rgba(195, 49, 51, 0.5)" }}
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeFilter === category
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(195,49,51,0.5)]"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <motion.div
                key={`skeleton-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden glass aspect-video"
              >
                <div className="absolute inset-0 bg-white/5 animate-pulse" />
                {/* Shimmer effect */}
                <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                
                <div className="absolute inset-x-0 bottom-0 p-8 flex items-end justify-between">
                  <div className="space-y-3 w-2/3">
                    <div className="h-4 bg-white/10 rounded w-1/3 animate-pulse" />
                    <div className="h-8 bg-white/10 rounded w-2/3 animate-pulse" />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 animate-pulse" />
                </div>
              </motion.div>
            ))
          ) : (
            projects
              .filter(project => activeFilter === "All" || project.category === activeFilter)
              .map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden glass aspect-video cursor-pointer"
              >
                 {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-40"
                  />
                </div>

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent`} />
                <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8 flex items-end justify-between">
                  <div>
                    <p className="text-secondary font-medium text-sm mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      {project.category}
                    </p>
                    <h3 className="text-3xl font-heading font-bold text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75 group-hover:bg-white group-hover:text-black">
                     <ArrowUpRight className="w-6 h-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
                  </div>
                </div>
              </motion.div>
            ))
          )}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageTransition>
  );
}
