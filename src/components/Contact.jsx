import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Estructuras Metálicas",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "Estructuras Metálicas",
        message: "",
      });
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactDetails = [
    {
      icon: Phone,
      title: "Teléfono",
      value: "+54 (11) 5555-8291",
      subtitle: "Llamadas y WhatsApp (Lunes a Viernes)",
    },
    {
      icon: Mail,
      title: "Correo Electrónico",
      value: "contacto@forjayco.com",
      subtitle: "Respuestas en menos de 24 horas hábiles",
    },
    {
      icon: MapPin,
      title: "Taller Industrial",
      value: "Parque Industrial Sur, Galpón 4",
      subtitle: "Buenos Aires, Argentina (Con cita previa)",
    },
    {
      icon: Clock,
      title: "Horario de Atención",
      value: "Lunes a Viernes: 8:00 a 17:00 hs",
      subtitle: "Sábados: 9:00 a 13:00 hs",
    },
  ];

  return (
    <section id="contacto" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Background Forge Fire Light Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-zinc-900 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-blue-500 font-display font-semibold uppercase tracking-wider text-sm block mb-3">
            Hablemos de tu proyecto
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-6">
            COTIZÁ TU OBRA O DISEÑO
          </h2>
          <p className="font-sans text-zinc-400 text-lg font-light leading-relaxed">
            Completá el formulario para solicitar una cotización estimada o coordinar una visita técnica a tu obra. Trabajamos sobre planos técnicos y bosquejos a mano.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactDetails.map((detail, index) => {
                const IconComponent = detail.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-4 p-5 rounded-lg bg-zinc-900/30 border border-zinc-900/80 backdrop-blur-sm"
                  >
                    <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-md text-blue-500 shrink-0 h-fit">
                      <IconComponent size={20} />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-zinc-300 text-sm">
                        {detail.title}
                      </h4>
                      <p className="font-sans text-zinc-100 font-medium text-sm mt-1">
                        {detail.value}
                      </p>
                      <p className="font-sans text-zinc-500 text-xs mt-0.5">
                        {detail.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Industrial Note */}
            <div className="p-6 rounded-lg border border-dashed border-zinc-800 bg-zinc-900/10">
              <h5 className="font-display font-bold text-sm text-zinc-300 mb-2 uppercase tracking-wide">
                ¿Sos Arquitecto o Constructor?
              </h5>
              <p className="font-sans text-zinc-500 text-xs leading-relaxed">
                Podés adjuntar tus pliegos, planos en DWG/PDF o renders de carpintería directamente por correo electrónico para una cotización de cómputo y presupuesto detallada.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-900/30 border border-zinc-900/60 backdrop-blur-md p-8 md:p-10 rounded-xl shadow-xl relative">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Name & Phone in Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="name"
                          className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400"
                        >
                          Nombre Completo
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Juan Pérez"
                          className="w-full bg-zinc-900 border border-zinc-800/80 focus:border-blue-500/80 rounded-md px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300 text-sm focus:ring-1 focus:ring-blue-500/30"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="phone"
                          className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400"
                        >
                          Teléfono de Contacto
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+54 9 11 1234 5678"
                          className="w-full bg-zinc-900 border border-zinc-800/80 focus:border-blue-500/80 rounded-md px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300 text-sm focus:ring-1 focus:ring-blue-500/30"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="email"
                        className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400"
                      >
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="juan@ejemplo.com"
                        className="w-full bg-zinc-900 border border-zinc-800/80 focus:border-blue-500/80 rounded-md px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300 text-sm focus:ring-1 focus:ring-blue-500/30"
                      />
                    </div>

                    {/* Service Selection */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="service"
                        className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400"
                      >
                        Servicio Requerido
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-zinc-900 border border-zinc-800/80 focus:border-blue-500/80 rounded-md px-4 py-3 text-zinc-100 focus:outline-none transition-all duration-300 text-sm focus:ring-1 focus:ring-blue-500/30 cursor-pointer"
                      >
                        <option value="Herrería Artística">Herrería Artística</option>
                        <option value="Estructuras Metálicas">Estructuras Metálicas</option>
                        <option value="Muebles de Diseño Industrial">Muebles de Diseño Industrial</option>
                        <option value="Automatizaciones & Seguridad">Automatizaciones & Seguridad</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="message"
                        className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400"
                      >
                        Detalles del Proyecto
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describí las medidas aproximadas, materiales y diseño que tenés en mente..."
                        className="w-full bg-zinc-900 border border-zinc-800/80 focus:border-blue-500/80 rounded-md px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300 text-sm resize-none focus:ring-1 focus:ring-blue-500/30"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full group flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3.5 rounded-md shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 cursor-pointer"
                    >
                      <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      Enviar Solicitud
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/30 rounded-full flex items-center justify-center text-blue-500 mb-6">
                      <CheckCircle2 size={36} className="animate-bounce" />
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-white mb-3">
                      ¡SOLICITUD ENVIADA!
                    </h3>
                    <p className="font-sans text-zinc-400 text-sm max-w-sm leading-relaxed mb-8">
                      Recibimos tus detalles correctamente. Nuestro equipo técnico analizará la información y se contactará en un plazo de 24 a 48 horas hábiles.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-6 py-2.5 rounded-md text-xs font-semibold hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
