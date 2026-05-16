export default function LandingProducts() {
  return (
    <section id="products" className="bg-[#07071A] border-t border-white/5 py-24 relative overflow-hidden">
      {/* Luces decorativas de fondo */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#F472B6]/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#6B63F0]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Encabezado de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#F472B6] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F472B6] animate-pulse"></span>
            Nuestros Productos
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Una suite completa de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] to-[#6B63F0]">soluciones IA</span>
          </h2>
          <p className="text-lg text-[#9CA3AF] leading-relaxed">
            Despliega asistentes inteligentes en todos tus canales. Desde tu sitio web hasta WhatsApp y el ecosistema interno de tu empresa.
          </p>
        </div>

        {/* Grid de Productos */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Producto 1: Web */}
          <div className="group relative bg-[#111827] rounded-[24px] border border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(107,99,240,0.2)] hover:border-white/10 flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-b from-[#6B63F0]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="p-8 flex flex-col flex-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6B63F0]/20 to-transparent border border-[#6B63F0]/30 flex items-center justify-center text-[#818CF8] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
              </div>
              <h3 className="relative z-10 text-2xl font-bold text-white mb-3">Chatflow Web</h3>
              <p className="relative z-10 text-[#9CA3AF] text-sm leading-relaxed mb-8">
                Integra un widget de chat en tu página web. Captura leads, responde preguntas de soporte técnico y guía a tus visitantes hacia la compra 24/7.
              </p>
              <ul className="space-y-3 mb-10 mt-auto">
                {['Widget personalizable', 'Captura de correos', 'Soporte multilenguaje'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-[#D1D5DB]">
                    <svg className="w-4 h-4 text-[#6B63F0] mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#" className="relative z-10 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#818CF8] transition-colors mt-auto">
                Explorar solución <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>
          </div>

          {/* Producto 2: WhatsApp (Destacado) */}
          <div className="group relative bg-[#111827] rounded-[24px] border border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(52,211,153,0.2)] hover:border-white/10 flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-b from-[#34D399]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            {/* Etiqueta Popular */}
            <div className="absolute top-0 right-8 bg-gradient-to-r from-[#34D399] to-[#10B981] text-[#07071A] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-b-lg z-20">
              Más popular
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#34D399]/20 to-transparent border border-[#34D399]/30 flex items-center justify-center text-[#6EE7B7] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              </div>
              <h3 className="relative z-10 text-2xl font-bold text-white mb-3">Chatflow WhatsApp</h3>
              <p className="relative z-10 text-[#9CA3AF] text-sm leading-relaxed mb-8">
                Lleva tu IA directamente al bolsillo de tus clientes. Automatiza ventas, reservas y seguimientos usando la API oficial de WhatsApp Cloud.
              </p>
              <ul className="space-y-3 mb-10 mt-auto">
                {['Integración API Oficial', 'Catálogos integrados', 'Recordatorios masivos'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-[#D1D5DB]">
                    <svg className="w-4 h-4 text-[#34D399] mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#" className="relative z-10 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#34D399] transition-colors mt-auto">
                Explorar solución <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>
          </div>

          {/* Producto 3: Uso Interno */}
          <div className="group relative bg-[#111827] rounded-[24px] border border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(244,114,182,0.2)] hover:border-white/10 flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-b from-[#F472B6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="p-8 flex flex-col flex-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F472B6]/20 to-transparent border border-[#F472B6]/30 flex items-center justify-center text-[#F9A8D4] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h3 className="relative z-10 text-2xl font-bold text-white mb-3">Chatflow Teams</h3>
              <p className="relative z-10 text-[#9CA3AF] text-sm leading-relaxed mb-8">
                Conecta tus manuales, políticas y Notion en un "cerebro" interno. Un bot privado para resolver dudas de tus empleados al instante en Slack o Teams.
              </p>
              <ul className="space-y-3 mb-10 mt-auto">
                {['Integración con Slack', 'RAG con documentos', 'Búsqueda semántica'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-[#D1D5DB]">
                    <svg className="w-4 h-4 text-[#F472B6] mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#" className="relative z-10 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#F472B6] transition-colors mt-auto">
                Explorar solución <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}