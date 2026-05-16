import { Link } from 'react-router-dom';

export default function LandingPricing() {
  return (
    <section id="pricing" className="bg-[#07071A] border-t border-white/5 py-24 relative overflow-hidden">
      {/* Luces decorativas de fondo */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#6B63F0]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#F472B6]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Encabezado de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] animate-pulse"></span>
            Planes Simples
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Precios transparentes para <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#818CF8] to-[#F472B6]">escalar tu negocio</span>
          </h2>
          <p className="text-lg text-[#9CA3AF] leading-relaxed">
            Comienza gratis y mejora tu plan conforme crecen tus ventas. Sin contratos a largo plazo ni costos ocultos.
          </p>
        </div>

        {/* Grid de Precios */}
        <div className="grid md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Plan Básico */}
          <div className="bg-[#111827] rounded-[24px] border border-white/5 p-8 relative flex flex-col hover:border-white/10 transition-colors duration-300">
            <h3 className="text-xl font-bold text-white mb-2">Básico</h3>
            <p className="text-[#9CA3AF] text-sm mb-6">Perfecto para proyectos pequeños y pruebas iniciales.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">$10</span>
              <span className="text-[#9CA3AF] font-medium"> /mes</span>
            </div>
            <Link to="/login" className="w-full text-center py-3 px-6 rounded-xl font-bold text-sm bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-colors mb-8">
              Comenzar con Básico
            </Link>
            <ul className="space-y-4 flex-1">
              {['1 Bot de Inteligencia Artificial', '1,000 mensajes al mes', 'Integración web (Widget)', 'Soporte por correo'].map((feature, i) => (
                <li key={i} className="flex items-start text-sm text-[#D1D5DB]">
                  <svg className="w-5 h-5 text-[#34D399] mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {feature}
                </li>
              ))}
              {['Conexión a WhatsApp', 'Múltiples modelos LLM'].map((feature, i) => (
                <li key={i + 10} className="flex items-start text-sm text-[#4B5563] opacity-60">
                  <svg className="w-5 h-5 text-[#4B5563] mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Pro (Destacado) */}
          <div className="bg-gradient-to-b from-[#1E1B4B] to-[#111827] rounded-[24px] border border-[#6B63F0]/40 p-8 relative flex flex-col shadow-[0_20px_40px_-15px_rgba(107,99,240,0.3)] md:scale-105 z-10">
            {/* Etiqueta Popular */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#6B63F0] to-[#F472B6] text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg">
              Más Popular
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2 text-center md:text-left mt-2">Profesional</h3>
            <p className="text-[#a78bfa] text-sm mb-6 text-center md:text-left">Todo lo que necesitas para automatizar tus ventas.</p>
            <div className="mb-6 text-center md:text-left">
              <span className="text-5xl font-extrabold text-white">$29</span>
              <span className="text-[#9CA3AF] font-medium"> /mes</span>
            </div>
            <Link to="/login" className="w-full text-center py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)] mb-8">
              Prueba Gratis de 14 días
            </Link>
            <ul className="space-y-4 flex-1">
              {[
                'Hasta 5 Bots Simultáneos', 
                '10,000 mensajes al mes', 
                'Integración oficial WhatsApp', 
                'Múltiples modelos (OpenAI, Claude)',
                'Handoff a humanos',
                'Soporte prioritario 24/7'
              ].map((feature, i) => (
                <li key={i} className="flex items-start text-sm text-white font-medium">
                  <svg className="w-5 h-5 text-[#34D399] mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Empresarial */}
          <div className="bg-[#111827] rounded-[24px] border border-white/5 p-8 relative flex flex-col hover:border-white/10 transition-colors duration-300">
            <h3 className="text-xl font-bold text-white mb-2">Empresarial</h3>
            <p className="text-[#9CA3AF] text-sm mb-6">Soluciones a medida para corporaciones de gran volumen.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">A medida</span>
            </div>
            <a href="#contacto" className="w-full text-center py-3 px-6 rounded-xl font-bold text-sm bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-colors mb-8">
              Contactar Ventas
            </a>
            <ul className="space-y-4 flex-1">
              {[
                'Bots ilimitados', 
                'Mensajes ilimitados', 
                'Despliegue en servidores propios (On-Premise)', 
                'Entrenamiento con datos corporativos',
                'SLA garantizado del 99.9%',
                'Gestor de cuenta dedicado'
              ].map((feature, i) => (
                <li key={i} className="flex items-start text-sm text-[#D1D5DB]">
                  <svg className="w-5 h-5 text-[#34D399] mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

        </div>
        
        {/* Trust Badge inferior */}
        <div className="mt-16 text-center">
          <p className="text-sm text-[#9CA3AF] flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#6B63F0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Pagos seguros procesados por Stripe. Cancela en cualquier momento.
          </p>
        </div>

      </div>
    </section>
  );
}