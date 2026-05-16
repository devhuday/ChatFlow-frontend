import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div className="hero-bg grain relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Reutilizamos la cuadrícula del index.css */}
      <div className="grid-lines" />

      {/* Botón Volver (Estilo sutil superior izquierdo) */}
      <Link 
        to="/" 
        className="absolute top-8 left-6 md:left-12 flex items-center gap-2 text-[#9CA3AF] hover:text-white transition-colors z-20 font-medium text-sm" 
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Volver al inicio
      </Link>

      <div className="w-full max-w-[420px] relative z-10 animate-fade-in-fast">
        
        {/* Tarjeta Glassmorphism de Login */}
        <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-[24px] shadow-[0_32px_64px_rgba(0,0,0,0.5),_0_0_80px_rgba(107,99,240,0.08)] p-8 md:p-10 relative overflow-hidden">
          
          {/* Destellos y Glows internos de la tarjeta */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6B63F0] to-transparent opacity-50"></div>
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-[#6B63F0]/20 blur-3xl rounded-full pointer-events-none"></div>

          {/* Logo y Encabezado */}
          <div className="flex flex-col items-center mb-8">
            <Link to="/" className="flex items-center gap-2.5 no-underline logo-glow mb-3">
              <div className="w-10 h-10 flex items-center justify-center shrink-0">
                <img src="/logo.png" alt="Chatflow Logo" className="w-full h-full object-contain rounded-xl" onError={(e) => { e.currentTarget.src = '/logo.svg'; }} />
              </div>
              <span className="logo-wordmark text-[26px]">Chatflow</span>
            </Link>
            <h2 className="text-white text-xl font-bold tracking-tight mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Bienvenido de nuevo</h2>
            <p className="text-[#9CA3AF] text-sm text-center font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Potencia tus ventas y atención al cliente
            </p>
          </div>

          {/* Formulario */}
          <form className="flex flex-col gap-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#D1D5DB]">Correo electrónico</label>
              <input 
                type="email" 
                placeholder="tu@empresa.com"
                className="bg-black/20 border border-white/10 text-white text-sm rounded-xl px-4 py-3.5 outline-none focus:border-[#6B63F0] focus:ring-1 focus:ring-[#6B63F0] transition-all placeholder:text-[#4B5563]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-[#D1D5DB]">Contraseña</label>
                <a href="#" className="text-xs font-medium text-[#8b5cf6] hover:text-[#a78bfa] transition-colors">¿La olvidaste?</a>
              </div>
              <input 
                type="password" 
                placeholder="••••••••"
                className="bg-black/20 border border-white/10 text-white text-sm rounded-xl px-4 py-3.5 outline-none focus:border-[#6B63F0] focus:ring-1 focus:ring-[#6B63F0] transition-all placeholder:text-[#4B5563] tracking-widest"
              />
            </div>

            <button type="submit" className="mt-2 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white font-bold text-[15px] px-4 py-3.5 rounded-xl hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)] active:scale-[0.98]">
              Ingresar
            </button>
          </form>

          {/* Pie de la tarjeta */}
          <div className="mt-8 text-center text-sm font-medium text-[#6B7280]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            ¿No tienes una cuenta? <Link to="/register" className="text-[#a78bfa] hover:text-white transition-colors">Regístrate gratis</Link>
          </div>
        </div>
      </div>
    </div>
  );
}