import { useState, useRef } from "react";
import { PageTransition } from "../components/PageTransition";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronRight, ChevronLeft, Zap, Target, BarChart, Rocket, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";

function InteractiveOrb() {
  const meshRef = useRef<any>(null);
  const coreRef = useRef<any>(null);
  const ringRef = useRef<any>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(t * 0.5) * 0.5;
      ringRef.current.rotation.y = t * 0.4;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.5;
      coreRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={2}>
      <group>
        {/* Outer Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.4, 0.02, 16, 100]} />
          <meshStandardMaterial color="#E3C35B" emissive="#E3C35B" emissiveIntensity={2} />
        </mesh>
        
        {/* Wireframe shell */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.7, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.15}
          />
        </mesh>
        
        {/* Inner solid core */}
        <mesh ref={coreRef} scale={1}>
          <sphereGeometry args={[1.2, 64, 64]} />
          <MeshDistortMaterial
            color="#C33133"
            attach="material"
            distort={0.5}
            speed={4}
            roughness={0.1}
            metalness={0.8}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none overflow-hidden" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#C33133" />
        <pointLight position={[-10, 10, -10]} intensity={1.5} color="#E3C35B" />
        <pointLight position={[0, -10, 0]} intensity={0.5} color="#ffffff" />
        <Float speed={1.5} rotationIntensity={2} floatIntensity={2}>
          <mesh position={[5, 1, -3]}>
            <torusKnotGeometry args={[2, 0.15, 128, 16]} />
            <meshStandardMaterial color="#C33133" wireframe transparent opacity={0.4} />
          </mesh>
        </Float>
        <Float speed={2} rotationIntensity={3} floatIntensity={1.5}>
          <mesh position={[-4, -2, -5]} rotation={[-0.5, 0.5, 0]}>
            <dodecahedronGeometry args={[2, 0]} />
            <meshStandardMaterial color="#E3C35B" metalness={0.8} roughness={0.2} transparent opacity={0.7} />
          </mesh>
        </Float>
        <Float speed={1} rotationIntensity={1.5} floatIntensity={3}>
          <mesh position={[0, -4, -10]}>
            <icosahedronGeometry args={[4, 1]} />
            <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.15} />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
}

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "HypeZilla completely transformed our online presence. Our organic traffic increased by 300% in just 4 months, and their cinematic design perfectly captures our brand essence.",
      name: "Priya Sharma",
      company: "Lumina Tech"
    },
    {
      quote: "Working with them was a game-changer. The Meta ads campaigns they built for us yielded a lightning-fast ROI we didn't think was possible in our saturated market.",
      name: "Rahul Verma",
      company: "Equinox Fitness"
    },
    {
      quote: "Their attention to detail and futuristic approach sets them apart. They didn't just build a website; they built a scalable digital ecosystem for our entire platform.",
      name: "Anjali Desai",
      company: "Vortex.AI"
    }
  ];

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <PageTransition>
      <div className="w-full relative z-10 overflow-hidden">
        {/* --- Hero Section --- */}
        <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 px-6 sm:px-12 max-w-7xl mx-auto w-full">
          <HeroBackground />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start text-left max-w-4xl mt-20 relative z-20 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-accent-glow text-[10px] uppercase font-bold tracking-widest"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Next-Gen Digital Marketing Agency
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold leading-[1.05] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 italic"
            >
              Scale Your<br/>
              <span className="text-white">Business With</span><br/>
              <span className="text-secondary drop-shadow-[0_0_15px_rgba(227,195,91,0.4)]">HypeZilla</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-white/60 max-w-lg font-light leading-relaxed"
            >
              We build cinematic digital experiences and high-converting marketing campaigns to position your brand as an industry leader.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 pt-4 items-center w-full sm:justify-start"
            >
              <Link
                to="/contact"
                className="px-8 py-4 bg-primary hover:bg-accent-glow rounded-xl font-bold text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(195,49,51,0.3)] transition-all flex items-center justify-center gap-3 w-full sm:w-auto text-white"
              >
                Book Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              
              <a
                href="https://wa.me/918439922493"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl font-bold text-sm uppercase tracking-widest transition-all w-full sm:w-auto text-center text-white"
              >
                WhatsApp Us
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full relative h-[400px] lg:h-[600px] flex items-center justify-center hidden lg:flex"
          >
            <div className="w-[400px] h-[400px] lg:w-[600px] lg:h-[600px] relative pointer-events-auto">
              <div className="absolute inset-0 bg-primary rounded-full blur-[100px] opacity-20" />
              
              <div className="absolute inset-0 z-10 cursor-move">
                <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                  <ambientLight intensity={0.5} />
                  <pointLight position={[10, 10, 10]} intensity={2} color="#E3C35B" />
                  <pointLight position={[-10, -10, -10]} intensity={1.5} color="#C33133" />
                  <InteractiveOrb />
                </Canvas>
              </div>

              {/* Floating Geometric Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0], rotate: [12, 16, 12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 right-10 w-48 h-48 bg-white/5 backdrop-blur-md border border-white/20 rounded-3xl flex items-center justify-center pointer-events-none z-20"
              >
                 <div className="w-24 h-24 border-2 border-secondary/40 rounded-full flex items-center justify-center animate-spin-slow">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded shadow-lg shadow-primary/40" />
                 </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 20, 0], rotate: [-6, -2, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-10 w-40 h-40 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex flex-col items-center justify-center space-y-2 pointer-events-none z-20"
              >
                 <div className="text-3xl font-bold text-secondary">+180%</div>
                 <div className="text-[10px] uppercase tracking-tighter text-white/50">Growth Rate</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Features/Stats Row */}
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7, delay: 0.6 }}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-20 relative z-20 w-full"
        >
          {[
             { icon: Target, label: "Hyper-Targeted Ads", desc: "Data-driven Meta & Google campaigns that convert relentlessly." },
             { icon: Rocket, label: "Cinematic 3D Web", desc: "Immersive WebGL & interactive experiences that hypnotize users." },
             { icon: Zap, label: "AI-Powered SEO", desc: "Dominate search rankings with neural optimization strategies." },
             { icon: BarChart, label: "Growth Architecture", desc: "Scalable sales funnels engineered for maximum revenue." }
          ].map((item, i) => (
             <motion.div 
               key={i} 
               whileHover={{ y: -5 }}
               className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl group hover:border-primary/50 hover:bg-white/10 transition-all cursor-pointer flex flex-col items-start text-left shadow-lg"
             >
               <div className="w-10 h-10 mb-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center text-secondary group-hover:scale-110 group-hover:text-primary transition-transform duration-300">
                 <item.icon className="w-5 h-5" />
               </div>
               <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-white group-hover:text-primary transition-colors">{item.label}</h4>
               <p className="text-xs text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">{item.desc}</p>
             </motion.div>
          ))}
        </motion.div>
        </section>

        {/* --- Trusted By Section --- */}
        <section className="py-12 border-y border-white/5 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-6 overflow-hidden flex flex-col items-center">
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-8 font-bold">Empowering Futuristic Brands</p>
            <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
               <motion.div 
                 animate={{ x: ["0%", "-50%"] }}
                 transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                 className="flex items-center gap-16 md:gap-24 opacity-50 whitespace-nowrap min-w-max pr-16 md:pr-24"
               >
                 {Array(2).fill([
                   <div key="1" className="text-xl font-heading font-bold italic">NEXUS</div>,
                   <div key="2" className="text-2xl font-bold tracking-widest">AETHER</div>,
                   <div key="3" className="text-lg font-heading font-extrabold tracking-tighter">VORTEX<span className="text-secondary">.AI</span></div>,
                   <div key="4" className="text-xl font-bold lowercase tracking-widest">synapse</div>,
                   <div key="5" className="text-2xl font-heading font-black italic">ORBIT</div>
                 ]).flat().map((el, i) => (
                   <div key={i} className="inline-block grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 pointer-events-auto">{el}</div>
                 ))}
               </motion.div>
            </div>
          </div>
        </section>

        {/* --- Why Choose Us / Overview --- */}
        <section className="py-24 px-6 sm:px-12 max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
             >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-[10px] uppercase font-bold tracking-widest mb-6">
                   <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                   The HypeZilla Advantage
                </div>
                <h2 className="text-4xl sm:text-5xl font-extrabold font-heading mb-6 tracking-tight leading-[1.1]">
                  Disrupt The Market With <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">Digital Excellence</span>
                </h2>
                <p className="text-lg text-white/60 mb-8 font-light leading-relaxed">
                  We don't just run ads or build websites. We create immersive digital ecosystems designed to capture attention and ruthlessly convert visitors into loyal clients.
                </p>
                <ul className="space-y-4">
                  {[
                    "AI-driven lead generation strategies",
                    "Cinematic Web Design & 3D Interactive UI",
                    "Laser-focused Meta & Google Ad Campaigns",
                    "Hyper-optimized Funnels & SEO"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                         <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
             </motion.div>
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="relative lg:h-[500px] w-full rounded-3xl overflow-hidden glass border-primary/20 group"
             >
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
               <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" alt="Dashboard Preview" className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-700" />
               <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]" />
               
               {/* Center Play Button effect */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover:scale-110 transition-transform duration-500 z-10">
                 <div className="relative w-20 h-20 rounded-full flex items-center justify-center">
                   <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/30 rounded-full group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors duration-500 shadow-[0_0_30px_rgba(195,49,51,0.3)]"></div>
                   <div className="w-0 h-0 border-y-[10px] border-y-transparent border-l-[16px] border-l-white ml-2 relative z-10 group-hover:border-l-accent-glow transition-colors duration-500" />
                 </div>
               </div>
             </motion.div>
          </div>
        </section>

        {/* --- Testimonials Section --- */}
        <section className="py-24 px-6 sm:px-12 max-w-7xl mx-auto w-full border-t border-white/5 bg-gradient-to-b from-transparent to-white/[0.01]">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-accent-glow text-[10px] uppercase font-bold tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Client Success
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight">
              Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">Visionaries</span>
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden relative min-h-[350px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="p-10 sm:p-14 rounded-3xl glass border-white/10 hover:border-primary/30 transition-colors relative group w-full absolute inset-0"
                >
                  <div className="absolute -top-6 -right-6 p-6 opacity-10 text-primary group-hover:opacity-30 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                    <Quote size={160} className="transform rotate-12" />
                  </div>
                  <Quote className="w-10 h-10 text-secondary/50 mb-8" />
                  <p className="text-white/80 font-light leading-relaxed mb-10 relative z-10 text-lg sm:text-xl md:text-2xl italic">"{testimonials[currentTestimonial].quote}"</p>
                  <div className="mt-auto relative z-10 flex items-center gap-4 border-t border-white/10 pt-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-[0_0_15px_rgba(195,49,51,0.4)]">
                      {testimonials[currentTestimonial].name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white text-lg">{testimonials[currentTestimonial].name}</div>
                      <div className="text-xs uppercase tracking-widest text-primary/80">{testimonials[currentTestimonial].company}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation & Pagination */}
            <div className="flex items-center justify-between mt-8 relative z-20 px-4">
              <div className="flex items-center gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentTestimonial 
                        ? "w-8 bg-primary shadow-[0_0_10px_rgba(195,49,51,0.5)]" 
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all glow-shadow-hover"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all glow-shadow-hover"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* --- Ready to Scale CTA --- */}
        <section className="py-12 px-6 sm:px-12 max-w-7xl mx-auto w-full mb-12">
           <div className="relative rounded-[2rem] overflow-hidden glass border-primary/30 p-10 sm:p-16 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-4xl sm:text-5xl font-extrabold font-heading mb-4 tracking-tight">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">Dominate?</span></h2>
                <p className="text-lg text-white/60 mb-8 font-light">Join the top 1% of businesses winning the digital landscape. Let's discuss your custom scale strategy today.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-primary hover:bg-accent-glow rounded-xl font-bold text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(195,49,51,0.3)] transition-all flex items-center justify-center gap-3 w-full sm:w-auto text-white"
                  >
                    Start Your Project <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
           </div>
        </section>
        
        {/* Founders / Location Contact Bar */}
        <div className="px-6 sm:px-12 max-w-7xl mx-auto w-full pb-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-8 border-t border-white/10 w-full z-20 relative">
            <div className="space-y-1 text-center md:text-left mb-6 md:mb-0">
              <p className="text-[10px] uppercase tracking-widest text-white/40">Founding Partners</p>
              <div className="flex justify-center md:justify-start gap-6">
                <div className="text-xs font-semibold text-white">Dhwaj Dubey <span className="text-primary font-bold mx-1">/</span> Himanshu Verma</div>
              </div>
            </div>
            <div className="space-y-1 text-center md:text-right">
              <p className="text-[10px] uppercase tracking-widest text-white/40">Location</p>
              <p className="text-xs text-white">Mathura, Uttar Pradesh, India</p>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
