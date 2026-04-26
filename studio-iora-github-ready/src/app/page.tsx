"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <main className="relative bg-iora-beige w-full overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full bg-iora-brown/10">
          {/* Use placeholder if image is missing */}
          <div className="w-full h-full bg-[url('/images/hero.jpg')] bg-cover bg-center grayscale-[20%]" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        
        <div className="relative z-10 text-center text-iora-beige flex flex-col items-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-8xl font-light tracking-tight max-w-5xl leading-[1.1]"
          >
            Visual storytelling <br/> through fashion & art
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1.2, delay: 0.8 }}
            className="font-sans mt-8 text-xs uppercase tracking-[0.4em] opacity-80"
          >
            Understated elegance
          </motion.p>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section className="py-40 md:py-60 px-6 md:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-start-4 md:col-span-8">
            <motion.p 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
              className="font-serif text-3xl md:text-5xl leading-tight text-iora-brown mb-12"
            >
              Studio IORA is a creative production house rooted in the idea of perception, vision, and seeing beyond the obvious.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
              className="font-sans text-lg text-iora-brown/70 max-w-2xl leading-loose"
            >
              Born from fashion, art, and storytelling, IORA creates visually strong, detail-driven imagery that blends contemporary aesthetics with subtle Indian sensibilities. We believe photography is not just about how something looks, but how it feels.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION (Cinematic Scroll) */}
      <section className="bg-iora-dark text-iora-beige py-32 px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-iora-beige/10">
          {['Campaigns', 'Editorial', 'Jewellery', 'E-commerce'].map((cat, i) => (
            <div key={i} className="group relative aspect-[3/4] overflow-hidden bg-iora-dark flex items-center justify-center border border-iora-beige/5">
              <span className="font-serif text-6xl md:text-8xl opacity-10 group-hover:opacity-100 transition-opacity duration-1000 uppercase italic">
                {cat}
              </span>
              <div className="absolute bottom-10 left-10 overflow-hidden">
                <p className="font-sans text-xs tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-500">View Collection</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PROCESS */}
      <section className="py-40 px-6 md:px-20">
        <h2 className="font-serif text-sm uppercase tracking-[0.3em] mb-20 opacity-50">Our Approach</h2>
        <div className="space-y-0">
          {[
            { step: "01", title: "Concept & Direction", desc: "Setting the narrative and visual tone." },
            { step: "02", title: "Planning & Production", desc: "Meticulous preparation and logistics." },
            { step: "03", title: "Shoot Execution", desc: "Capturing the story with precision." },
            { step: "04", title: "Refinement & Delivery", desc: "Post-production and final delivery." }
          ].map((item, idx) => (
            <div key={idx} className="group border-t border-iora-brown/10 py-12 grid grid-cols-1 md:grid-cols-12 items-center hover:bg-iora-brown/[0.02] transition-colors px-4">
              <span className="md:col-span-1 font-sans text-xs opacity-40">{item.step}</span>
              <h3 className="md:col-span-5 font-serif text-3xl md:text-4xl">{item.title}</h3>
              <p className="md:col-span-6 font-sans text-sm text-iora-brown/60 md:text-right uppercase tracking-wider">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FOUNDER */}
      <section className="py-40 bg-iora-beige px-6 md:px-20 border-t border-iora-brown/5">
        <div className="max-w-4xl">
          <h2 className="font-serif text-5xl md:text-7xl text-iora-brown mb-10">Vasu Rana</h2>
          <p className="font-sans text-xl text-iora-brown/80 leading-relaxed italic mb-12">
            Fashion and travel photographer working between Surat and Mumbai. Specializing in editorial, narrative-driven imagery with a cinematic and refined visual language.
          </p>
          <div className="flex flex-col gap-4 font-sans text-sm tracking-widest uppercase opacity-60">
             <a href="mailto:connectwithiora@gmail.com">connectwithiora@gmail.com</a>
             <a href="tel:+919173263265">+91 9173263265</a>
             <a href="https://instagram.com/studio_iora">@studio_iora</a>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h3 className="font-serif text-4xl md:text-6xl text-iora-brown mb-10">Let’s create <br/> something timeless.</h3>
        <a 
          href="https://wa.me/919173263265" 
          className="px-12 py-5 border border-iora-brown text-iora-brown font-sans text-xs uppercase tracking-[0.3em] hover:bg-iora-brown hover:text-iora-beige transition-all duration-700"
        >
          Start a Project
        </a>
      </section>

    </main>
  );
}