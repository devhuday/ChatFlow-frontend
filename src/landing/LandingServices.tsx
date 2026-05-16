export default function LandingServices() {
  return (
    <section id="servicios" className="bg-[#07071A] border-t border-white/5 py-24 relative overflow-hidden">
      {/* Blur decorativo de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[#6B63F0]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#a78bfa] font-bold tracking-wide uppercase text-sm mb-3">Características Principales</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">Todo lo que necesitas para vender en piloto automático</h3>
          <p className="text-lg text-[#9CA3AF] leading-relaxed">Nuestra plataforma combina la mejor inteligencia artificial con herramientas diseñadas específicamente para maximizar tus conversiones y la satisfacción de tus clientes.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {/* Card 1 */}
          <div className="bg-[#111827] p-8 rounded-3xl border border-white/5 shadow-lg hover:shadow-[0_10px_40px_rgba(107,99,240,0.15)] hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6B63F0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 bg-white/5 border border-white/10 text-[#a78bfa] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#6B63F0]/30 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h4 className="relative z-10 text-xl font-bold mb-3 text-white">Respuestas sin latencia</h4>
            <p className="relative z-10 text-[#9CA3AF] leading-relaxed text-sm">Tus clientes nunca esperarán. Nuestro bot procesa y responde preguntas frecuentes en milisegundos, 24 horas al día, 7 días a la semana.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111827] p-8 rounded-3xl border border-white/5 shadow-lg hover:shadow-[0_10px_40px_rgba(168,85,247,0.15)] hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#a855f7]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 bg-white/5 border border-white/10 text-[#c084fc] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#a855f7]/30 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h4 className="relative z-10 text-xl font-bold mb-3 text-white">Múltiples Modelos AI</h4>
            <p className="relative z-10 text-[#9CA3AF] leading-relaxed text-sm">No te ates a un solo proveedor. Elige el "cerebro" de tu bot alternando entre OpenAI, Claude o Gemini según tus necesidades.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#111827] p-8 rounded-3xl border border-white/5 shadow-lg hover:shadow-[0_10px_40px_rgba(16,185,129,0.15)] hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 bg-white/5 border border-white/10 text-[#34d399] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#10b981]/30 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <h4 className="relative z-10 text-xl font-bold mb-3 text-white">Handoff Humano</h4>
            <p className="relative z-10 text-[#9CA3AF] leading-relaxed text-sm">Deja que el bot filtre los leads y asigne a agentes humanos en la bandeja de entrada compartida solo cuando estén listos para cerrar.</p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#111827] p-8 rounded-3xl border border-white/5 shadow-lg hover:shadow-[0_10px_40px_rgba(245,158,11,0.15)] hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 bg-white/5 border border-white/10 text-[#fbbf24] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#f59e0b]/30 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h4 className="relative z-10 text-xl font-bold mb-3 text-white">Analíticas Avanzadas</h4>
            <p className="relative z-10 text-[#9CA3AF] leading-relaxed text-sm">Toma decisiones basadas en datos. Visualiza volumen de mensajes, tiempos de respuesta y rendimiento de tus bots en tiempo real.</p>
          </div>

          {/* Card 5 */}
          <div className="bg-[#111827] p-8 rounded-3xl border border-white/5 shadow-lg hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)] hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 bg-white/5 border border-white/10 text-[#60a5fa] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#3b82f6]/30 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" /></svg>
            </div>
            <h4 className="relative z-10 text-xl font-bold mb-3 text-white">Integración con CRMs</h4>
            <p className="relative z-10 text-[#9CA3AF] leading-relaxed text-sm">Conecta fácilmente con HubSpot, Salesforce o sincroniza mediante Webhooks para que la información fluya hacia tus herramientas.</p>
          </div>

          {/* Card 6 */}
          <div className="bg-[#111827] p-8 rounded-3xl border border-white/5 shadow-lg hover:shadow-[0_10px_40px_rgba(236,72,153,0.15)] hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#ec4899]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 bg-white/5 border border-white/10 text-[#f472b6] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#ec4899]/30 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            </div>
            <h4 className="relative z-10 text-xl font-bold mb-3 text-white">Flujos Visuales</h4>
            <p className="relative z-10 text-[#9CA3AF] leading-relaxed text-sm">Crea árboles de decisión complejos sin escribir una sola línea de código, guiando a tus usuarios exactamente por donde quieres.</p>
          </div>

        </div>
      </div>
    </section>
  );
}