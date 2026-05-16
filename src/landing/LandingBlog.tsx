export default function LandingBlog() {
  const posts = [
    {
      category: 'Tutoriales',
      categoryColor: 'text-[#a78bfa] bg-[#6B63F0]/10 border-[#6B63F0]/20',
      title: 'Cómo automatizar tu atención al cliente en WhatsApp',
      excerpt: 'Descubre paso a paso cómo conectar Chatflow con tu número de WhatsApp Business y empezar a responder 24/7.',
      date: '12 May, 2024',
      readTime: '5 min',
      gradient: 'from-[#6B63F0] to-[#8b5cf6]'
    },
    {
      category: 'Casos de Éxito',
      categoryColor: 'text-[#34d399] bg-[#10b981]/10 border-[#10b981]/20',
      title: 'Aumentando la conversión un 300% con IA',
      excerpt: 'Conoce cómo la tienda "TechStore" implementó flujos de venta automatizados y multiplicó sus ingresos en un mes.',
      date: '28 Abr, 2024',
      readTime: '4 min',
      gradient: 'from-[#34D399] to-[#10B981]'
    },
    {
      category: 'Novedades',
      categoryColor: 'text-[#f472b6] bg-[#ec4899]/10 border-[#ec4899]/20',
      title: 'Nuevos modelos: GPT-4o y Claude 3 Opus',
      excerpt: 'Ya puedes elegir los modelos más avanzados del mercado para que sean el "cerebro" de tus asistentes virtuales.',
      date: '15 Abr, 2024',
      readTime: '3 min',
      gradient: 'from-[#F472B6] to-[#ec4899]'
    }
  ];

  return (
    <section id="blog" className="bg-[#07071A] border-t border-white/5 py-24 relative overflow-hidden">
      {/* Luces decorativas de fondo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#6B63F0]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#60A5FA] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse"></span>
            Blog & Recursos
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Aprende a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#C084FC]">dominar la IA</span>
          </h2>
          <p className="text-lg text-[#9CA3AF] leading-relaxed">
            Descubre guías, casos de estudio y las últimas novedades para sacar el máximo provecho a tus bots.
          </p>
        </div>

        {/* Grid de Artículos */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <div key={i} className="group flex flex-col bg-[#111827] rounded-[24px] border border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
              <div className={`h-48 w-full bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md border ${post.categoryColor}`}>{post.category}</span>
                  <span className="text-xs font-medium text-[#6B7280]">{post.readTime} lectura</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#a78bfa] transition-colors leading-snug">{post.title}</h3>
                <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                  <span className="text-xs font-medium text-[#6B7280]">{post.date}</span>
                  <a href="#blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-[#a78bfa] transition-colors">Leer más <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}