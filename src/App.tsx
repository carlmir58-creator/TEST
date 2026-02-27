import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ChevronRight, ArrowRight, 
  Layers, Shield, HardHat, Ruler, 
  Box, Wind, Warehouse, Layout,
  CheckCircle2, MapPin, Phone, Mail,
  Linkedin, Instagram, Facebook
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-charcoal/90 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-industrial-yellow flex items-center justify-center rounded-sm rotate-45">
            <div className="w-4 h-4 border-2 border-charcoal -rotate-45"></div>
          </div>
          <span className="text-xl font-extrabold tracking-tighter uppercase">GRVISION</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#solutions" className="hover:text-industrial-yellow transition-colors">Soluciones</a>
          <a href="#process" className="hover:text-industrial-yellow transition-colors">Proceso</a>
          <a href="#faq" className="hover:text-industrial-yellow transition-colors">FAQ</a>
          <button className="bg-industrial-yellow text-charcoal px-6 py-2.5 rounded-sm font-bold hover:bg-white transition-all yellow-glow">
            SOLICITAR PRESUPUESTO
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-charcoal border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#solutions" onClick={() => setIsMenuOpen(false)}>Soluciones</a>
            <a href="#process" onClick={() => setIsMenuOpen(false)}>Proceso</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a>
            <button className="bg-industrial-yellow text-charcoal px-6 py-3 rounded-sm font-bold">SOLICITAR PRESUPUESTO</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-industrial-yellow/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff10 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-industrial-yellow mb-6">
            <span className="w-2 h-2 rounded-full bg-industrial-yellow animate-pulse"></span>
            Precisión en Ingeniería
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase">
            Transformamos <br />
            <span className="text-industrial-yellow">Espacios</span> en <br />
            Activos de Marca
          </h1>
          <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
            Soluciones arquitectónicas de alta gama especializadas en Señalética Técnica 3D, 
            Toldos Estructurales, Estanterías Industriales y Ventanas Térmicas Premium.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-industrial-yellow text-charcoal px-8 py-4 rounded-sm font-extrabold flex items-center gap-2 hover:bg-white transition-all group">
              INICIAR PROYECTO <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/5 border border-white/10 px-8 py-4 rounded-sm font-extrabold hover:bg-white/10 transition-all">
              VER SOLUCIONES
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 glass-card p-4 rotate-3 hover:rotate-0 transition-transform duration-500">
             <img 
               src="https://picsum.photos/seed/industrial/800/1000" 
               alt="Industrial Architecture" 
               className="rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute -bottom-6 -right-6 bg-industrial-yellow text-charcoal p-6 rounded-sm font-black text-2xl shadow-2xl">
               EST. 1998
             </div>
          </div>
          <div className="absolute -top-10 -left-10 w-full h-full border-2 border-white/5 rounded-2xl -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

const ServicesBento = () => {
  const services = [
    {
      title: "Letras Corpóreas 3D",
      desc: "Señalética de acrílico y acero cortada con precisión con iluminación LED integrada para el máximo impacto de marca.",
      icon: <Layers className="w-8 h-8" />,
      image: "https://picsum.photos/seed/signage/600/400",
      size: "lg:col-span-2"
    },
    {
      title: "Toldos Comerciales",
      desc: "Soluciones estructurales y resistentes al clima diseñadas para durabilidad y elegancia arquitectónica.",
      icon: <Wind className="w-8 h-8" />,
      image: "https://picsum.photos/seed/awning/600/400",
      size: "lg:col-span-1"
    },
    {
      title: "Estanterías Industriales",
      desc: "Sistemas de racks y almacenamiento de alta resistencia diseñados para máxima seguridad y eficiencia de espacio.",
      icon: <Warehouse className="w-8 h-8" />,
      image: "https://picsum.photos/seed/shelving/600/400",
      size: "lg:col-span-1"
    },
    {
      title: "PVC y Aluminio",
      desc: "Aislamiento térmico de alto rendimiento y ventanas DVH para espacios comerciales modernos.",
      icon: <Layout className="w-8 h-8" />,
      image: "https://picsum.photos/seed/windows/600/400",
      size: "lg:col-span-2"
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-black/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-mono text-industrial-yellow uppercase tracking-[0.3em] mb-4">Soluciones Principales</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase">Excelencia Industrial</h3>
          </div>
          <p className="text-white/50 max-w-md">
            Combinamos la precisión de la ingeniería con la visión arquitectónica para entregar 
            infraestructura que perdura en el tiempo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className={`${s.size} group relative overflow-hidden glass-card h-[400px] cursor-pointer`}
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={s.image} 
                  alt={s.title} 
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700 grayscale"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent"></div>
              </div>
              
              <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                <div className="mb-4 text-industrial-yellow group-hover:scale-110 transition-transform origin-left">
                  {s.icon}
                </div>
                <h4 className="text-2xl font-bold mb-2 uppercase tracking-tight">{s.title}</h4>
                <p className="text-white/60 text-sm max-w-xs group-hover:text-white transition-colors">
                  {s.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-industrial-yellow font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  Saber más <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { title: "Consultoría", desc: "Evaluación técnica y definición del alcance del proyecto.", icon: <Ruler /> },
    { title: "Renderizado 3D", desc: "Visualización de la estructura antes de la fabricación.", icon: <Box /> },
    { title: "Fabricación", desc: "Manufactura de alta calidad en nuestras instalaciones.", icon: <HardHat /> },
    { title: "Instalación", desc: "Montaje y configuración profesional en el sitio.", icon: <Shield /> }
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-mono text-industrial-yellow uppercase tracking-[0.3em] mb-4">Nuestro Método</h2>
          <h3 className="text-4xl md:text-5xl font-black uppercase">El Flujo de Trabajo Estructural</h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 hidden lg:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-charcoal border border-white/10 flex items-center justify-center mb-6 yellow-glow group hover:border-industrial-yellow transition-colors">
                  <div className="text-industrial-yellow group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                </div>
                <div className="absolute -top-4 text-6xl font-black text-white/5 select-none">0{i + 1}</div>
                <h4 className="text-xl font-bold mb-3 uppercase tracking-tight">{step.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const QuoteWizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    size: '',
    timeline: '',
    email: ''
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <section className="py-24 bg-industrial-yellow/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="glass-card p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
            <motion.div 
              className="h-full bg-industrial-yellow"
              initial={{ width: '25%' }}
              animate={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          <div className="mb-12">
            <span className="text-xs font-mono text-industrial-yellow uppercase tracking-widest">Paso {step} de 4</span>
            <h3 className="text-3xl font-black uppercase mt-2">Obtén un presupuesto instantáneo</h3>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {['Señalética 3D', 'Toldos', 'Estanterías', 'Ventanas'].map(s => (
                  <button 
                    key={s}
                    onClick={() => { setFormData({...formData, service: s}); nextStep(); }}
                    className={`p-6 border rounded-sm text-left transition-all ${formData.service === s ? 'border-industrial-yellow bg-industrial-yellow/10' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <div className="font-bold uppercase tracking-tight">{s}</div>
                    <div className="text-xs text-white/40 mt-1">Solución Técnica</div>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <label className="block text-sm font-bold uppercase tracking-widest text-white/60">Escala del Proyecto</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['Pequeño', 'Mediano', 'Empresarial'].map(size => (
                    <button 
                      key={size}
                      onClick={() => { setFormData({...formData, size}); nextStep(); }}
                      className={`p-4 border rounded-sm transition-all ${formData.size === size ? 'border-industrial-yellow bg-industrial-yellow/10' : 'border-white/10 hover:border-white/30'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button onClick={prevStep} className="text-xs uppercase font-bold text-white/40 hover:text-white">Volver</button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <label className="block text-sm font-bold uppercase tracking-widest text-white/60">Plazo deseado</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['Urgente (< 2 semanas)', 'Estándar (1 mes)', 'Flexible', 'Fase de planificación'].map(t => (
                    <button 
                      key={t}
                      onClick={() => { setFormData({...formData, timeline: t}); nextStep(); }}
                      className={`p-4 border rounded-sm transition-all ${formData.timeline === t ? 'border-industrial-yellow bg-industrial-yellow/10' : 'border-white/10 hover:border-white/30'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button onClick={prevStep} className="text-xs uppercase font-bold text-white/40 hover:text-white">Volver</button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <label className="block text-sm font-bold uppercase tracking-widest text-white/60">Información de contacto</label>
                <input 
                  type="email" 
                  placeholder="tu@email.com"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-industrial-yellow transition-colors"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <button 
                  className="w-full bg-industrial-yellow text-charcoal py-4 rounded-sm font-black uppercase tracking-widest hover:bg-white transition-all"
                  onClick={() => alert('¡Solicitud de presupuesto enviada!')}
                >
                  Enviar solicitud
                </button>
                <button onClick={prevStep} className="text-xs uppercase font-bold text-white/40 hover:text-white">Volver</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-6 h-6 bg-industrial-yellow flex items-center justify-center rounded-sm rotate-45">
                <div className="w-3 h-3 border-2 border-charcoal -rotate-45"></div>
              </div>
              <span className="text-xl font-extrabold tracking-tighter uppercase">GRVISION</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Soluciones industriales premium para arquitectura comercial y señalética técnica. 
              Excelencia en ingeniería desde 1998.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-industrial-yellow hover:text-charcoal transition-all"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-industrial-yellow hover:text-charcoal transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-industrial-yellow hover:text-charcoal transition-all"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Soluciones</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-industrial-yellow transition-colors">Señalética 3D</a></li>
              <li><a href="#" className="hover:text-industrial-yellow transition-colors">Toldos Comerciales</a></li>
              <li><a href="#" className="hover:text-industrial-yellow transition-colors">Estanterías Industriales</a></li>
              <li><a href="#" className="hover:text-industrial-yellow transition-colors">Ventanas PVC</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Contacto</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-industrial-yellow shrink-0" />
                <span>Calle Industrial 123, <br />Distrito Tecnológico, CP 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-industrial-yellow shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-industrial-yellow shrink-0" />
                <span>contacto@grvision.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Boletín</h4>
            <p className="text-xs text-white/40 mb-4">Recibe actualizaciones técnicas y muestras de proyectos.</p>
            <div className="flex">
              <input 
                type="text" 
                placeholder="Correo electrónico"
                className="bg-white/5 border border-white/10 border-r-0 p-3 rounded-l-sm outline-none text-sm w-full focus:border-industrial-yellow transition-colors"
              />
              <button className="bg-industrial-yellow text-charcoal px-4 rounded-r-sm hover:bg-white transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/20 font-mono uppercase tracking-widest">
          <p>© 2024 GRVISION Industrial. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal selection:bg-industrial-yellow selection:text-charcoal">
      <Navbar />
      <Hero />
      <ServicesBento />
      <ProcessSection />
      <QuoteWizard />
      
      {/* FAQ Section */}
      <section id="faq" className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono text-industrial-yellow uppercase tracking-[0.3em] mb-4">Soporte</h2>
          <h3 className="text-4xl font-black uppercase">Preguntas Frecuentes</h3>
        </div>
        <div className="space-y-4">
          {[
            { q: "¿Cuál es el tiempo de entrega típico para señalética 3D?", a: "La fabricación estándar toma de 10 a 15 días hábiles después de la aprobación del diseño." },
            { q: "¿Ofrecen evaluaciones técnicas en el sitio?", a: "Sí, nuestros ingenieros realizan relevamientos completos del sitio para todos los proyectos estructurales." },
            { q: "¿Sus toldos están certificados contra el viento?", a: "Todos nuestros toldos comerciales están diseñados para cumplir con los requisitos locales de carga de viento." }
          ].map((item, i) => (
            <div key={i} className="glass-card p-6">
              <h4 className="font-bold uppercase tracking-tight mb-2 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-industrial-yellow" />
                {item.q}
              </h4>
              <p className="text-sm text-white/50">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
