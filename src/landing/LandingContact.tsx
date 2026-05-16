export default function LandingContact() {
  return (
    <footer id="contacto" className="bg-[#07071A] border-t border-white/5 relative overflow-hidden pt-24">
      {/* Luces decorativas de fondo */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#6B63F0]/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      {/* Contenedor de la Tarjeta de Contacto */}
      <div className="max-w-3xl mx-auto px-6 mb-24 relative z-10">
        <div className="bg-gradient-to-br from-[#111827] to-[#0f1420] border border-[#6B63F0]/20 rounded-[24px] p-12 md:p-16 text-center relative overflow-hidden shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
          
          {/* Glow superior de la tarjeta */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[radial-gradient(ellipse,rgba(107,99,240,0.15)_0%,transparent_70%)] pointer-events-none"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#6B63F0]/10 border border-[#6B63F0]/25 px-4 py-1.5 rounded-full text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-6">
              💬 Estamos aquí para ayudarte
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
              ¿Tienes alguna duda?
            </h2>
            <p className="text-[#9CA3AF] text-lg max-w-md mx-auto mb-8 leading-relaxed">
              Contáctanos y te ayudaremos a escalar tus ventas con la automatización de WhatsApp.
            </p>
            <a 
              href="mailto:contacto@chatflow.com" 
              className="inline-flex items-center gap-2.5 bg-white text-[#0A0A1A] font-bold px-8 py-4 rounded-xl hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(255,255,255,0.15)] transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z"/>
                <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z"/>
              </svg>
              Contactar ahora
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Footer */}
      <div className="border-t border-white/5 py-8 relative z-10 bg-[#0A0A1A]/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Chatflow Logo" className="w-6 h-6 object-contain rounded-md" onError={(e) => { e.currentTarget.src = '/logo.svg'; }} />
            <span className="text-white font-bold tracking-tight text-lg">Chatflow</span>
          </div>
          <p className="text-[#6B7280] text-sm font-medium">© {new Date().getFullYear()} Chatflow. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm font-medium text-[#6B7280] hover:text-white transition-colors">Términos</a>
            <a href="#" className="text-sm font-medium text-[#6B7280] hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}