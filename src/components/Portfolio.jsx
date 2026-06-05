import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Layers } from "lucide-react";

export default function Portfolio() {
  const [filter, setFilter] = useState("Todos");

  const categories = ["Todos", "Arquitectura", "Interiores", "Estructuras"];

  const projects = [
    {
      id: 1,
      title: "Portón Pivotante Minimalista",
      description: "Portón de acceso vehicular en chapa plegada reforzada con bastidor pesado de acero al carbono y cerradura electromagnética.",
      category: "Arquitectura",
      image: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Reja de Seguridad de Forja Artística",
      description: "Reja artesanal para ventanales fabricada en barras macizas de hierro forjado a mano con detalles decorativos tradicionales en caliente.",
      category: "Arquitectura",
      image: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Portón Corredizo Automatizado",
      description: "Portón corredizo con lamas de acero galvanizado, motor de alta velocidad de apertura y cierre e integración con sistema inteligente.",
      category: "Estructuras",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Rejas Perimetrales de Diseño Moderno",
      description: "Cerramiento frontal de seguridad residencial combinando perfiles tubulares horizontales y pilares de hormigón visto.",
      category: "Arquitectura",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Baranda Balcón en Vidrio y Hierro",
      description: "Estructura soporte en hierro macizo acabado negro satinado con cristales de seguridad laminados templados.",
      category: "Interiores",
      image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Cerramiento Estilo Industrial",
      description: "Mampara divisoria modular en perfiles de hierro en T finos y cristales transparentes con puerta pivotante.",
      category: "Interiores",
      image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 7,
      title: "Portón Metálico Industrial",
      description: "Portón metálico de hoja simple con refuerzos estructurales y acabado galvanizado para resistencia a la corrosión.",
      category: "Arquitectura",
      image: "https://images.unsplash.com/photo-1519731233058-2f1a3c9b7a3b?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 8,
      title: "Reja Metálica Ornamental",
      description: "Reja de balcón en hierro forjado con detalles ornamentales y tratamiento anticorrosivo.",
      category: "Arquitectura",
      image: "https://images.unsplash.com/photo-1565182999561-8c9f0d3d6f3b?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 9,
      title: "Puerta Metálica de Entrada",
      description: "Puerta de acceso peatonal en chapa maciza con herrajes de seguridad y acabado texturado.",
      category: "Estructuras",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const filteredProjects =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="trabajos" className="py-24 md:py-32 bg-zinc-900/40 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-950 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-blue-500 font-display font-semibold uppercase tracking-wider text-sm block mb-3">
              Portafolio
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
              TRABAJOS QUE PERDURAN
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-zinc-950 p-1 border border-zinc-800/60 rounded-lg self-start">
                  {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`relative font-sans text-xs md:text-sm font-semibold uppercase tracking-wider px-4 py-2.5 rounded-md transition-all duration-300 cursor-pointer ${
                  filter === category
                    ? "text-white"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {/* Background sliding indicator */}
                  {filter === category && (
                  <motion.div
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-blue-500 rounded-md shadow-md shadow-blue-500/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group relative h-96 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-xl overflow-hidden shadow-lg cursor-pointer"
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Dark Overlay (visible by default on mobile, hover on desktop) */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/20 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6" />

                {/* Content Box */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-400">
                  {/* Category Badge (desktop only shows with content) */}
                  <span className="text-blue-500 font-display font-semibold text-xs uppercase tracking-widest mb-2 flex items-center gap-1.5 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                    <Layers size={12} />
                    {project.category}
                  </span>

                  {/* Project Title */}
                  <h3 className="font-display font-bold text-xl text-white mb-2 lg:text-zinc-100 lg:group-hover:text-white transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="font-sans text-zinc-400 text-xs md:text-sm font-light leading-relaxed mb-4 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300">
                    {project.description}
                  </p>

                  {/* Click/Action Icon */}
                  <div className="flex items-center gap-1 text-xs text-blue-500 font-bold opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 mt-2">
                    <Maximize2 size={12} />
                    <span>Ampliar proyecto</span>
                  </div>
                </div>

                {/* Border Accent Glow on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-blue-500/20 rounded-xl transition-all duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
