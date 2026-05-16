import { Link } from 'react-router-dom';
import LandingHeader from '../landing/LandingHeader';
import LandingServices from '../landing/LandingServices';
import LandingProducts from '../landing/LandingProducts';
import LandingPricing from '../landing/LandingPricing';
import LandingBlog from '../landing/LandingBlog';
import LandingContact from '../landing/LandingContact';

const LogoSVG = ({ size = 32 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width={size} height={size}>
    <rect width="200" height="200" rx="50" fill="#6B63F0"/>
    <path d="M50 45 H150 Q166 45 166 61 V128 Q166 144 150 144
             H88 L68 170 L68 144 H50 Q34 144 34 128 V61 Q34 45 50 45 Z"
          fill="none" stroke="white" strokeWidth="12"
          strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="82" cy="88" r="8" fill="white"/>
    <circle cx="118" cy="88" r="8" fill="white"/>
    <path d="M72 110 Q100 130 128 110"
          fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
  </svg>
);

export default function LandingPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap');

        .landing-root * { font-family: 'Outfit', sans-serif; }

        /* ── Headline ── */
        .hero-title {
          font-size: clamp(42px, 6vw, 72px);
          font-weight: 900;
          color: #fff;
          line-height: 1.05;
          letter-spacing: -0.035em;
        }
        .hero-gradient-text {
          background: linear-gradient(135deg, #818CF8 0%, #C084FC 40%, #F472B6 80%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Badge ── */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(107,99,240,0.12);
          border: 1px solid rgba(107,99,240,0.3);
          border-radius: 999px;
          padding: 5px 14px;
          font-size: 12.5px;
          font-weight: 600;
          color: #a78bfa;
          letter-spacing: 0.02em;
          margin-bottom: 22px;
        }
        .badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #6B63F0;
          box-shadow: 0 0 6px #6B63F0;
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%,100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        /* ── CTA Buttons ── */
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #6B63F0 0%, #8b5cf6 100%);
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          padding: 14px 28px;
          border-radius: 14px;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(107,99,240,0.35);
          position: relative;
          overflow: hidden;
        }
        .btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #7c75f5 0%, #a78bfa 100%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .btn-primary:hover::before { opacity: 1; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(107,99,240,0.45); }
        .btn-primary:active { transform: translateY(0); }
        .btn-primary span { position: relative; z-index: 1; }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.12);
          color: #D1D5DB;
          font-size: 15px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: 14px;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, transform 0.2s;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.09);
          color: #fff;
          transform: translateY(-1px);
        }

        /* ── Social proof ── */
        .social-proof {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
        }
        .avatar-stack { display: flex; }
        .avatar-stack img, .avatar-stack div {
          width: 32px; height: 32px;
          border-radius: 50%;
          border: 2px solid #07071A;
          margin-left: -10px;
          background: linear-gradient(135deg, #6B63F0, #F472B6);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: #fff;
        }
        .avatar-stack :first-child { margin-left: 0; }
        .social-text { font-size: 13px; color: #6B7280; line-height: 1.4; }
        .social-text strong { color: #D1D5DB; font-weight: 600; }

        /* ── Chat card ── */
        .chat-card {
          background: linear-gradient(145deg, #111827 0%, #0f1420 100%);
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.07);
          box-shadow:
            0 0 0 1px rgba(107,99,240,0.1),
            0 32px 64px rgba(0,0,0,0.5),
            0 0 80px rgba(107,99,240,0.08);
          overflow: hidden;
        }

        .chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 600;
          color: #34D399;
          background: rgba(52,211,153,0.1);
          border: 1px solid rgba(52,211,153,0.2);
          border-radius: 999px;
          padding: 3px 9px;
        }
        .status-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #34D399;
          box-shadow: 0 0 6px #34D399;
          animation: pulse-dot 2s ease-in-out infinite;
        }

        .msg-bot {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.06);
          color: #E5E7EB;
          font-size: 13.5px;
          line-height: 1.5;
          padding: 12px 16px;
          border-radius: 16px;
          border-bottom-left-radius: 4px;
          max-width: 85%;
        }

        .msg-user {
          background: linear-gradient(135deg, rgba(107,99,240,0.25), rgba(139,92,246,0.2));
          border: 1px solid rgba(107,99,240,0.2);
          color: #E5E7EB;
          font-size: 13.5px;
          line-height: 1.5;
          padding: 12px 16px;
          border-radius: 16px;
          border-bottom-right-radius: 4px;
          max-width: 85%;
        }

        .msg-success {
          background: linear-gradient(135deg, rgba(52,211,153,0.1), rgba(16,185,129,0.08));
          border: 1px solid rgba(52,211,153,0.15);
          color: #6EE7B7;
          font-size: 13px;
          line-height: 1.5;
          padding: 12px 16px;
          border-radius: 16px;
          border-bottom-left-radius: 4px;
          max-width: 90%;
        }

        /* ── Floating tags ── */
        .float-tag {
          position: absolute;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          border-radius: 12px;
          padding: 8px 14px;
          font-size: 12px;
          font-weight: 600;
          color: #9CA3AF;
          white-space: nowrap;
          pointer-events: none;
        }
        .float-tag-1 {
          top: -16px; left: -20px;
          animation: float1 4s ease-in-out infinite;
        }
        .float-tag-2 {
          bottom: 60px; right: -24px;
          animation: float2 4.5s ease-in-out infinite 0.5s;
        }
        @keyframes float1 {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float2 {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(6px); }
        }
      `}</style>

      <div className="landing-root min-h-screen bg-[#07071A] overflow-x-hidden">
        <LandingHeader />

        {/* ── Hero ── */}
        <main id="home" className="hero-bg grain relative w-full min-h-screen flex items-center pt-[60px]">
          <div className="grid-lines" />

          <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between px-6 py-16 lg:py-28 gap-14">

            {/* Left */}
            <div className="w-full lg:w-[52%] flex flex-col text-left">
              <div className="hero-badge">
                <span className="badge-dot" />
                Potenciado por IA · Disponible 24/7
              </div>

              <h1 className="hero-title mb-5">
                Crea tu Bot de IA<br />
                <span className="hero-gradient-text">Sin esfuerzo</span>
              </h1>

              <p className="text-[#9CA3AF] text-[15.5px] max-w-lg leading-relaxed font-medium mb-10">
                Chatflow conecta LLMs con los datos y flujos de tu empresa.
                Automatiza soporte, ventas y operaciones con IA conversacional de última generación.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/login" className="btn-primary">
                  <span>Empezar gratis</span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" style={{position:'relative',zIndex:1}}>
                    <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
                  </svg>
                </Link>
                <a href="#features" className="btn-secondary">
                  Ver características
                </a>
              </div>

              {/* Social proof */}
              <div className="social-proof">
                <div className="avatar-stack">
                  {['JR','AM','KL','+9'].map((initials, i) => (
                    <div key={i} style={{background: ['linear-gradient(135deg,#6B63F0,#8b5cf6)','linear-gradient(135deg,#F472B6,#ec4899)','linear-gradient(135deg,#34D399,#059669)','rgba(255,255,255,0.08)'][i]}}>
                      {initials}
                    </div>
                  ))}
                </div>
                <p className="social-text">
                  <strong>+200 empresas</strong> ya automatizan con Chatflow
                </p>
              </div>
            </div>

            {/* Right — Chat Mockup */}
            <div className="w-full lg:w-[44%] flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[400px]">

                {/* Floating tags */}
                <div className="float-tag float-tag-1">
                  ✦ Integración en 5 min
                </div>
                <div className="float-tag float-tag-2">
                  🔒 Datos seguros
                </div>

                <div className="chat-card">
                  {/* Card header */}
                  <div className="chat-header">
                    <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                      <LogoSVG size={36} />
                      <div>
                        <div style={{color:'#fff', fontSize:'14px', fontWeight:700, lineHeight:1.2}}>Chatflow</div>
                        <div className="status-badge" style={{marginTop:'3px'}}>
                          <span className="status-dot" />
                          En línea
                        </div>
                      </div>
                    </div>
                    <div style={{display:'flex', gap:'10px', color:'#4B5563'}}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{width:'16px',height:'16px',cursor:'pointer',transition:'color 0.2s'}} onMouseOver={e=>(e.currentTarget.style.color='#9CA3AF')} onMouseOut={e=>(e.currentTarget.style.color='#4B5563')}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{width:'16px',height:'16px',cursor:'pointer',transition:'color 0.2s'}} onMouseOver={e=>(e.currentTarget.style.color='#9CA3AF')} onMouseOut={e=>(e.currentTarget.style.color='#4B5563')}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                    </div>
                  </div>

                  {/* Messages */}
                  <div style={{padding:'20px', display:'flex', flexDirection:'column', gap:'16px'}}>

                    <div style={{display:'flex', alignItems:'flex-end', gap:'10px'}}>
                      <LogoSVG size={28} />
                      <div className="msg-bot">
                        ¡Hola! ¿Me podrías proporcionar el número de seguimiento, por favor?
                      </div>
                    </div>

                    <div style={{display:'flex', alignItems:'flex-end', justifyContent:'flex-end', gap:'10px'}}>
                      <div className="msg-user">
                        1A2B 3C1A 2B3C 1A3C
                      </div>
                      <div style={{width:'28px',height:'28px',borderRadius:'50%',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.1)',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',color:'#6B7280'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{width:'13px',height:'13px'}}><path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" /></svg>
                      </div>
                    </div>

                    {/* Typing indicator */}
                    <div style={{display:'flex', alignItems:'flex-end', gap:'10px'}}>
                      <LogoSVG size={28} />
                      <div style={{display:'flex', alignItems:'center', gap:'4px', padding:'10px 14px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'12px', borderBottomLeftRadius:'4px'}}>
                        {[0,0.2,0.4].map((delay,i) => (
                          <span key={i} style={{display:'block',width:'6px',height:'6px',borderRadius:'50%',background:'#6B63F0',animation:`bounce-dot 1.2s ease-in-out ${delay}s infinite`}} />
                        ))}
                      </div>
                    </div>
                    <style>{`
                      @keyframes bounce-dot {
                        0%,80%,100% { transform: translateY(0); opacity: 0.5; }
                        40% { transform: translateY(-5px); opacity: 1; }
                      }
                    `}</style>

                    <div style={{display:'flex', alignItems:'flex-end', gap:'10px'}}>
                      <LogoSVG size={28} />
                      <div className="msg-success">
                        ✓ ¡Tu paquete llegó a Nueva York! Entrega estimada hoy entre 2–5 PM.
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div style={{padding:'0 20px 20px'}}>
                    <div style={{height:'1px',background:'rgba(255,255,255,0.05)',marginBottom:'16px'}} />
                    <Link
                      to="/login"
                      style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',background:'linear-gradient(135deg,#6B63F0,#8b5cf6)',color:'#fff',fontWeight:700,fontSize:'14px',padding:'13px',borderRadius:'12px',textDecoration:'none',transition:'opacity 0.2s'}}
                      onMouseOver={e=>(e.currentTarget.style.opacity='0.9')}
                      onMouseOut={e=>(e.currentTarget.style.opacity='1')}
                    >
                      Obtén Chatflow por $10/mes
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style={{width:'14px',height:'14px'}}><path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" /></svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Services */}
        <LandingServices />

        {/* Products */}
        <LandingProducts />
        
        {/* Pricing */}
        <LandingPricing />

        {/* Blog */}
        <LandingBlog />

        {/* Contacto & Footer */}
        <LandingContact />
      </div>
    </>
  );
}
