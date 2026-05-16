import React, { useState } from 'react';
import { useClerkAuth } from '../hooks/useClerkAuth';
import { Link } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { submitAuth, authenticateWithOAuth, isLoading } = useClerkAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await submitAuth(isLogin, email, password, name);
    } catch (err: any) {
      console.error(err);
      setError(err.errors?.[0]?.message || err.message || 'Ocurrió un error en la autenticación.');
    }
  };

  const handleOAuth = (strategy: "oauth_google" | "oauth_apple" | "oauth_facebook") => {
    authenticateWithOAuth(strategy);
  };

  return (
    <div className="hero-bg grain relative min-h-screen flex items-center justify-center px-4 overflow-hidden font-sans">
      {/* Cuadrícula decorativa de fondo (index.css) */}
      <div className="grid-lines" />

      {/* Botón Volver (Estilo sutil superior izquierdo) */}
      <Link 
        to="/" 
        className="absolute top-8 left-6 md:left-12 flex items-center gap-2 text-[#9CA3AF] hover:text-white transition-colors z-20 font-medium text-sm" 
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Volver al inicio
      </Link>

      <div className="w-full max-w-[420px] relative z-10 animate-fade-in-fast my-8">
        
        {/* Tarjeta Glassmorphism de Login */}
        <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-[24px] shadow-[0_32px_64px_rgba(0,0,0,0.5),_0_0_80px_rgba(107,99,240,0.08)] p-8 md:p-10 relative overflow-hidden">
          
          {/* Destellos y Glows internos de la tarjeta */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6B63F0] to-transparent opacity-50"></div>
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-[#6B63F0]/20 blur-3xl rounded-full pointer-events-none"></div>

          {/* Logo y Encabezado */}
          <div className="flex flex-col items-center mb-8">
            <Link to="/" className="flex items-center gap-2.5 no-underline logo-glow mb-4">
              <div className="w-10 h-10 flex items-center justify-center shrink-0">
                <img src="/logo.png" alt="Chatflow Logo" className="w-full h-full object-contain rounded-xl" onError={(e) => { e.currentTarget.src = '/logo.svg'; }} />
              </div>
              <span className="logo-wordmark text-[26px]">Chatflow</span>
            </Link>
            <h2 className="text-white text-xl font-bold tracking-tight mb-1">
              {isLogin ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
            </h2>
            <p className="text-[#9CA3AF] text-sm text-center font-medium">
              {isLogin ? 'Potencia tus ventas y atención al cliente' : 'Comienza a automatizar tus conversaciones'}
            </p>
          </div>
  
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {!isLogin && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#D1D5DB]">Nombre completo</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Juan Pérez"
                  className="bg-black/20 border border-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-[#6B63F0] focus:ring-1 focus:ring-[#6B63F0] transition-all placeholder:text-[#4B5563]"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#D1D5DB]">Correo electrónico</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="tu@empresa.com"
                className={`bg-black/20 border ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-[#6B63F0] focus:ring-[#6B63F0]'} text-white text-sm rounded-xl px-4 py-3 outline-none focus:ring-1 transition-all placeholder:text-[#4B5563]`}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#D1D5DB]">Contraseña</label>
                {isLogin && (
                  <a href="#" className="text-[11px] font-medium text-[#8b5cf6] hover:text-[#a78bfa] transition-colors">¿La olvidaste?</a>
                )}
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  required
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className={`w-full bg-black/20 border ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-[#6B63F0] focus:ring-[#6B63F0]'} text-white text-sm rounded-xl px-4 py-3 pr-10 outline-none focus:ring-1 transition-all placeholder:text-[#4B5563] tracking-widest`}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-[#6B7280] hover:text-[#D1D5DB] transition-colors"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243L6.228 6.228" /></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.432 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 px-3 py-2 rounded-lg text-xs font-medium animate-fade-in mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div id="clerk-captcha"></div>

            <button 
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white font-bold text-[14px] px-4 py-3 rounded-xl hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed h-[46px]"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : (
                isLogin ? 'Ingresar' : 'Crear cuenta'
              )}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-[#111827] text-[#6B7280] font-medium">O continuar con</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <button onClick={() => handleOAuth('oauth_google')} type="button" className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors shadow-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              </button>
              <button onClick={() => handleOAuth('oauth_apple')} type="button" className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors shadow-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor"><path d="M16.365 14.384c-.015-3.076 2.505-4.55 2.617-4.618-1.43-2.095-3.645-2.38-4.407-2.42-1.85-.187-3.626 1.09-4.57 1.09-.945 0-2.42-1.076-3.95-1.045-2.015.03-3.87 1.17-4.904 2.97-2.09 3.618-.535 8.97 1.51 11.92 1.003 1.448 2.19 3.07 3.738 3.013 1.488-.057 2.05-.96 3.82-.96 1.768 0 2.296.96 3.82.93 1.56-.03 2.585-1.48 3.57-2.924 1.144-1.666 1.614-3.28 1.64-3.364-.038-.016-3.064-1.173-3.084-4.593zM14.98 4.67c.813-.984 1.36-2.35 1.21-3.71-1.168.047-2.61.776-3.442 1.777-.66.8-1.265 2.187-1.094 3.52 1.296.1 2.632-.61 3.326-1.587z"/></svg>
              </button>
              <button onClick={() => handleOAuth('oauth_facebook')} type="button" className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors shadow-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-xs font-medium text-[#6B7280]">
            {isLogin ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'} 
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-1.5 text-[#a78bfa] hover:text-white transition-colors"
            >
              {isLogin ? 'Regístrate gratis' : 'Inicia Sesión'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}