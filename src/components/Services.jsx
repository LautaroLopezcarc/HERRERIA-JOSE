import React from "react";
import { motion } from "framer-motion";
import { Hammer, Wrench, Shield, Ruler } from "lucide-react";

export default function Services() {
  const servicesData = [
    {
      title: "Herrería Artística",
      description: "Forja tradicional de autor. Creación de piezas únicas y decorativas, barandas artesanales, rejas ornamentales y detalles escultóricos adaptados a tu estilo.",
      icon: Hammer,
      badge: "Artesanal",
    },
    {
      title: "Estructuras Metálicas",
      description: "Diseño, fabricación y montaje de escaleras flotantes, pérgolas modernas, entrepisos y estructuras de alta resistencia con cálculo de carga y nivelación láser.",
      icon: Ruler,
      badge: "Arquitectura",
    },
    {
      title: "Muebles de Diseño Industrial",
      description: "Fusión de metales pesados con maderas macizas nobles. Mesas de living, estanterías, barras y mobiliario corporativo a medida con acabados mate de alta durabilidad.",
      icon: Wrench,
      badge: "Interiores",
    },
    {
      title: "Automatizaciones & Seguridad",
      description: "Portones levadizos, corredizos y pivotantes automatizados con sistemas de alta velocidad. Rejas premium integradas con cerramientos inteligentes.",
      icon: Shield,
      badge: "Tecnología",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="servicios" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-zinc-900/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-blue-500 font-display font-semibold uppercase tracking-wider text-sm block mb-3"
          >
            Qué hacemos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-6"
          >
            SERVICIOS DE METALURGIA DE ALTA PRECISIÓN
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-zinc-400 text-lg font-light leading-relaxed"
          >
            Desde la concepción de la idea y renders 3D, hasta la instalación final en obra. Aplicamos los más altos estándares de calidad y durabilidad en cada soldadura.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {servicesData.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative bg-zinc-900/35 border border-zinc-900 hover:border-blue-500/30 rounded-xl p-8 md:p-10 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between overflow-hidden shadow-xl"
              >
                {/* Glow overlay on hover */}
                <div className="absolute -inset-px bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl" />

                <div>
                  {/* Badge & Icon Row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-blue-500 group-hover:text-white group-hover:bg-blue-500 transition-all duration-300 shadow-md">
                      <IconComponent size={24} className="stroke-[1.5]" />
                    </div>
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest bg-zinc-950 border border-zinc-900 px-3 py-1 rounded-full">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-2xl text-zinc-100 mb-4 transition-colors group-hover:text-white">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-zinc-400 text-sm md:text-base font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Micro details / link */}
                <div className="flex items-center gap-1 text-blue-500 text-sm font-semibold mt-auto opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 select-none">
                  Saber más <span className="text-lg">→</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
