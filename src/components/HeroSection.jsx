import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Flame, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-zinc-950 pt-20 overflow-hidden"
    >
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?q=80&w=2070&auto=format&fit=crop"
          alt="Forja de metal fundido"
          className="w-full h-full object-cover object-center opacity-30 select-none pointer-events-none"
        />
        {/* Radial gradient to create focus on the center and fade to deep black at edges */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_10%,_#141416_80%)]" />
        {/* Linear gradient for bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60" />
      </div>

      {/* Industrial Grid Deco */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Floating Forge Glow Element */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-md mb-6"
          >
            <Flame size={14} className="text-blue-500 animate-pulse fill-blue-500/20" />
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-300">
              Herrería de Autor & Alta Precisión
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.05] mb-6"
          >
            FORJANDO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-400 to-blue-300 forge-glow-text">IDEAS</span>,<br />
            ASEGURANDO ESPACIOS
          </motion.h1>

          {/* Slogan */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed font-light"
          >
            Combinamos técnicas tradicionales de fragua con metalurgia contemporánea y corte de precisión para crear piezas estructurales, mobiliario de diseño y portones inteligentes con acabados premium.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            {/* Primary CTA */}
            <button
              onClick={() => handleScrollTo("trabajos")}
              className="w-full sm:w-auto group relative flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-md shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 cursor-pointer"
            >
              Ver Trabajos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={() => handleScrollTo("contacto")}
              className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-semibold px-8 py-4 rounded-md transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              Cotizar Proyecto
            </button>
          </motion.div>

          {/* Highlights Info */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 border-t border-zinc-900 pt-10 mt-16 text-left w-full max-w-3xl"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-blue-500 mt-1 shrink-0" size={20} />
              <div>
                <h4 className="font-display font-semibold text-zinc-200 text-sm">Garantía Estructural</h4>
                <p className="text-xs text-zinc-500 mt-0.5">Materiales normalizados y soldaduras homologadas.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-blue-500 mt-1 shrink-0" size={20} />
              <div>
                <h4 className="font-display font-semibold text-zinc-200 text-sm">Diseño de Autor</h4>
                <p className="text-xs text-zinc-500 mt-0.5">Planos técnicos y renderizado previo 3D.</p>
              </div>
            </div>
            <div className="hidden md:flex items-start gap-3">
              <ShieldCheck className="text-blue-500 mt-1 shrink-0" size={20} />
              <div>
                <h4 className="font-display font-semibold text-zinc-200 text-sm">Instalación Premium</h4>
                <p className="text-xs text-zinc-500 mt-0.5">Montaje técnico con nivelación láser digital.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Forge Spark / Glow at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none z-10" />
    </section>
  );
}
