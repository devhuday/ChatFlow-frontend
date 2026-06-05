import React, { useState, useEffect } from 'react';
import type { DashboardStats, Bot } from '../utils/types';
import { IconSend, IconMail, IconMessages, IconServerCog, IconClock, IconRobot, IconTrendingUp, IconTrendingDown, IconMinus } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import { useDashboardStats } from '../hooks/useDashboardStats';

interface DashboardProps {
  stats?: DashboardStats;
  bots: Bot[];
}

const LogoSVG = ({ size = 32 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width={size} height={size} style={{ flexShrink: 0 }}>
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

const DASH_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap');

  .dash-root { font-family: 'Outfit', sans-serif; }

  /* ── Stagger fade-in ── */
  @keyframes dash-fade-up {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .dash-animate { animation: dash-fade-up 0.45s ease both; }
  .dash-animate-1 { animation-delay: 0.05s; }
  .dash-animate-2 { animation-delay: 0.10s; }
  .dash-animate-3 { animation-delay: 0.15s; }
  .dash-animate-4 { animation-delay: 0.20s; }
  .dash-animate-5 { animation-delay: 0.25s; }
  .dash-animate-6 { animation-delay: 0.30s; }
  .dash-animate-7 { animation-delay: 0.35s; }

  /* ── Ambient glow on header logo ── */
  .header-logo-wrap {
    position: relative;
  }
  .header-logo-wrap::after {
    content: '';
    position: absolute;
    inset: -8px;
    border-radius: 18px;
    background: radial-gradient(circle, rgba(107,99,240,0.4) 0%, transparent 70%);
    z-index: -1;
    animation: pulse-glow 3s ease-in-out infinite;
  }
  @keyframes pulse-glow {
    0%,100% { opacity: 0.6; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.1); }
  }

  /* ── Wordmark gradient ── */
  .dash-wordmark {
    background: linear-gradient(90deg, #fff 50%, #a78bfa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 900;
    letter-spacing: -0.03em;
  }

  /* ── Grid background for chart card ── */
  .chart-grid-bg {
    background-image:
      linear-gradient(rgba(107,99,240,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(107,99,240,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  /* ── Stat card ── */
  .stat-card {
    background: linear-gradient(145deg, #111827 0%, #0c1020 100%);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 22px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.25s, box-shadow 0.25s, transform 0.2s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.35);
    cursor: default;
  }
  .stat-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(107,99,240,0.08) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
  }
  .stat-card:hover {
    border-color: rgba(107,99,240,0.4);
    box-shadow: 0 0 40px rgba(107,99,240,0.12), 0 16px 40px rgba(0,0,0,0.4);
    transform: translateY(-2px);
  }
  .stat-card:hover::before { opacity: 1; }

  /* ── Bar chart bar ── */
  .chart-bar {
    transition: height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s;
    border-radius: 6px 6px 0 0;
  }
  .chart-bar-idle {
    background: linear-gradient(to top, rgba(107,99,240,0.5), rgba(107,99,240,0.25));
  }
  .chart-bar-active {
    background: linear-gradient(to top, #6B63F0, #F472B6);
    box-shadow: 0 0 20px rgba(244,114,182,0.5), 0 0 40px rgba(107,99,240,0.3);
  }

  /* ── Tooltip ── */
  .chart-tooltip {
    background: rgba(7,7,26,0.92);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(107,99,240,0.25);
    border-radius: 14px;
    padding: 14px 16px;
    box-shadow: 0 16px 40px rgba(0,0,0,0.7), 0 0 20px rgba(107,99,240,0.15);
    min-width: 160px;
    pointer-events: none;
    animation: dash-fade-up 0.15s ease;
  }

  /* ── Bot row ── */
  .bot-row {
    background: linear-gradient(90deg, rgba(255,255,255,0.03) 0%, transparent 100%);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 14px;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: border-color 0.2s, background 0.2s, transform 0.2s, box-shadow 0.2s;
    cursor: pointer;
  }
  .bot-row:hover {
    border-color: rgba(107,99,240,0.4);
    background: linear-gradient(90deg, rgba(107,99,240,0.06) 0%, transparent 100%);
    transform: translateX(3px);
    box-shadow: 0 4px 20px rgba(107,99,240,0.1);
  }

  /* ── Section card ── */
  .section-card {
    background: linear-gradient(145deg, #111827 0%, #0c1020 100%);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 24px;
    position: relative;
    transition: border-color 0.3s, box-shadow 0.3s;
    box-shadow: 0 16px 48px rgba(0,0,0,0.4);
  }
  .section-card:hover {
    border-color: rgba(107,99,240,0.3);
    box-shadow: 0 0 50px rgba(107,99,240,0.1), 0 24px 48px rgba(0,0,0,0.45);
  }

  /* ── Live badge ── */
  .live-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: rgba(52,211,153,0.1);
    border: 1px solid rgba(52,211,153,0.2);
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 11px;
    font-weight: 700;
    color: #34D399;
    letter-spacing: 0.02em;
  }
  .live-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: #34D399;
    box-shadow: 0 0 6px #34D399;
    animation: pulse-dot 2s ease-in-out infinite;
  }
  @keyframes pulse-dot {
    0%,100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.75); }
  }

  /* ── Number counter animation ── */
  @keyframes count-up {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .stat-value { animation: count-up 0.5s ease both; }
`;

export default function Dashboard({ bots }: DashboardProps) {
  const { isSignedIn: isAuthenticated } = useAuth();
  const { stats, isLoading } = useDashboardStats(isAuthenticated ?? false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBarsVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center w-full h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const maxTotal = stats.chartData.reduce((max, d) => Math.max(max, d.sent + d.received), 0);
  const dynamicSafeMax = Math.max(100, Math.ceil(maxTotal / 100) * 100);

  return (
    <>
      <style>{DASH_STYLES}</style>

      <div className="dash-root space-y-7 pb-10">
      
        {/* ── Header ── */}
        <div className="dash-animate dash-animate-1 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="header-logo-wrap w-12 h-12 flex items-center justify-center shrink-0">
              <LogoSVG size={48} />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(22px,3vw,30px)', fontWeight: 900, color: '#fff', margin: 0, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                Resumen de{' '}
                <span className="dash-wordmark" style={{ fontSize: 'inherit' }}>Chatflow</span>
              </h2>
              <p style={{ color: '#6B7280', fontSize: '13px', marginTop: '4px', fontWeight: 500 }}>
                Monitorea el rendimiento de tus asistentes en tiempo real.
              </p>
            </div>
          </div>
          <div className="live-badge">
            <span className="live-dot" />
            En vivo
          </div>
        </div>

        {/* ── KPI Grid ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Mensajes Enviados',      value: stats.totalMessagesSent.toLocaleString(),      trend: '+12.5%', pos: true,  icon: <IconSend className="w-5 h-5" stroke={2} />,       color: 'blue',    delay: 'dash-animate-2' },
            { title: 'Mensajes Recibidos',     value: stats.totalMessagesReceived.toLocaleString(),  trend: '+8.2%',  pos: true,  icon: <IconMail className="w-5 h-5" stroke={2} />,       color: 'blue',    delay: 'dash-animate-3' },
            { title: 'Conversaciones Activas', value: stats.totalConversations.toLocaleString(),     trend: '-2.4%',  pos: false, icon: <IconMessages className="w-5 h-5" stroke={2} />,   color: 'purple',  delay: 'dash-animate-4' },
            { title: 'Bots Operativos',        value: stats.activeBots.toString(),                  trend: 'Estable',pos: true,  icon: <IconServerCog className="w-5 h-5" stroke={2} />,  color: 'emerald', delay: 'dash-animate-5' },
          ].map(({ title, value, trend, pos, icon, color, delay }) => (
            <div key={title} className={`dash-animate ${delay}`}>
              <StatCard title={title} value={value} trend={trend} isPositive={pos} icon={icon} color={color as any} />
            </div>
          ))}
        </div>

        {/* ── Chart + Bots ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Chart Card */}
          <div className="lg:col-span-2 section-card dash-animate dash-animate-6 z-20">
            {/* Background mesh */}
            <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none z-0">
              <div className="absolute inset-0 chart-grid-bg" style={{ maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)' }} />
              <div className="absolute top-0 right-0 w-64 h-64" style={{ background: 'radial-gradient(circle, rgba(107,99,240,0.08) 0%, transparent 70%)' }} />
            </div>

            <div className="relative z-10 p-7 flex flex-col h-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:'18px', fontWeight:800, color:'#fff', letterSpacing:'-0.02em', margin:0 }}>
                    Actividad de Mensajería
                  </h3>
                  <p style={{ fontSize:'13px', color:'#6B7280', marginTop:'4px', fontWeight:500 }}>
                    Mensajes enviados y recibidos por período
                  </p>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:'6px', fontSize:'12px', fontWeight:600, color:'#818CF8', background:'rgba(107,99,240,0.1)', border:'1px solid rgba(107,99,240,0.2)', borderRadius:'999px', padding:'4px 12px' }}>
                  <span style={{ width:'7px', height:'7px', borderRadius:'50%', background:'#6B63F0', boxShadow:'0 0 8px rgba(107,99,240,0.8)', display:'inline-block' }} />
                  Actividad Total
                </div>
              </div>

              {/* Y-axis + bars */}
              <div style={{ display:'flex', flex:1, minHeight:'220px' }}>
                {/* Y axis labels */}
                <div style={{ display:'flex', flexDirection:'column', justifyContent:'space-between', paddingBottom:'28px', paddingRight:'12px', paddingTop:'4px', fontSize:'11px', color:'rgba(107,114,128,0.8)', fontWeight:600, userSelect:'none', minWidth:'32px', textAlign:'right' }}>
                  {[dynamicSafeMax, dynamicSafeMax * 0.75, dynamicSafeMax * 0.5, dynamicSafeMax * 0.25, 0].map(v => <span key={v}>{v}</span>)}
                </div>

                {/* Chart area */}
                <div style={{ flex:1, position:'relative' }}>
                  {/* Guide lines */}
                  <div style={{ position:'absolute', inset:'0 0 28px 0', display:'flex', flexDirection:'column', justifyContent:'space-between', pointerEvents:'none' }}>
                    {[0,1,2,3,4].map(i => (
                      <div key={i} style={{ width:'100%', height:'1px', background: i === 4 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)' }} />
                    ))}
                  </div>

                  {/* Bars */}
                  <div style={{ position:'relative', zIndex:10, display:'flex', alignItems:'flex-end', height:'100%', paddingBottom:'28px', gap:'2px' }}>
                    {stats.chartData.map((d, i) => {
                      const total = d.sent + d.received;
                      const heightPct = barsVisible ? `${(total / dynamicSafeMax) * 100}%` : '0%';
                      const isHovered = hoveredIndex === i;

                      return (
                        <div
                          key={i}
                          onMouseEnter={() => setHoveredIndex(i)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          style={{ flex:1, height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-end', position:'relative', borderRadius:'8px', transition:'background 0.2s', background: isHovered ? 'rgba(255,255,255,0.03)' : 'transparent', cursor:'pointer' }}
                        >
                          {/* Tooltip */}
                          {isHovered && (
                            <div
                              className="chart-tooltip"
                              style={{
                                position:'absolute',
                                bottom:'calc(100% - 24px)',
                                left: i === 0 ? '0' : i === stats.chartData.length - 1 ? 'auto' : '50%',
                                right: i === stats.chartData.length - 1 ? '0' : 'auto',
                                transform: i !== 0 && i !== stats.chartData.length - 1 ? 'translateX(-50%)' : 'none',
                                zIndex: 20,
                              }}
                            >
                              <p style={{ fontWeight:800, color:'#fff', fontSize:'13px', marginBottom:'10px', paddingBottom:'8px', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>{d.name}</p>
                              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px' }}>
                                <span style={{ color:'#6B7280', fontSize:'12px', fontWeight:500 }}>Enviados</span>
                                <span style={{ color:'#818CF8', fontWeight:700, fontSize:'13px' }}>{d.sent}</span>
                              </div>
                              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px' }}>
                                <span style={{ color:'#6B7280', fontSize:'12px', fontWeight:500 }}>Recibidos</span>
                                <span style={{ color:'#E5E7EB', fontWeight:700, fontSize:'13px' }}>{d.received}</span>
                              </div>
                              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'8px', borderTop:'1px solid rgba(255,255,255,0.08)' }}>
                                <span style={{ color:'#9CA3AF', fontSize:'11px', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em' }}>Total</span>
                                <span style={{ color:'#fff', fontWeight:900, fontSize:'15px' }}>{total}</span>
                              </div>
                            </div>
                          )}

                          {/* Bar */}
                          <div
                            className={`chart-bar ${isHovered ? 'chart-bar-active' : 'chart-bar-idle'}`}
                            style={{ width:'65%', height: heightPct, minHeight: total > 0 ? '4px' : '0', maxWidth:'40px' }}
                          />

                          {/* X label */}
                          <span style={{ fontSize:'11px', fontWeight:700, color: isHovered ? '#F472B6' : '#4B5563', marginTop:'8px', transition:'color 0.2s', userSelect:'none', position:'absolute', bottom:0 }}>
                            {d.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bots Card */}
          <div className="section-card dash-animate dash-animate-7 z-10">
            <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none z-0">
              <div className="absolute top-0 left-0 w-64 h-64" style={{ background: 'radial-gradient(circle, rgba(244,114,182,0.06) 0%, transparent 70%)' }} />
            </div>

            <div className="relative z-10 p-7 flex flex-col h-full">
              <div style={{ display:'flex', alignItems:'center', justifyItems: 'space-between', justifyContent:'space-between', marginBottom:'20px' }}>
                <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:'18px', fontWeight:800, color:'#fff', letterSpacing:'-0.02em', margin:0 }}>
                  Estado de Bots
                </h3>
                <Link
                  to="/dashboard/bots"
                  style={{ fontSize:'12px', fontWeight:700, color:'#818CF8', background:'rgba(107,99,240,0.1)', border:'1px solid rgba(107,99,240,0.2)', borderRadius:'999px', padding:'4px 12px', textDecoration:'none', transition:'background 0.2s, color 0.2s' }}
                  onMouseOver={e => { e.currentTarget.style.background='rgba(107,99,240,0.2)'; e.currentTarget.style.color='#a78bfa'; }}
                  onMouseOut={e => { e.currentTarget.style.background='rgba(107,99,240,0.1)'; e.currentTarget.style.color='#818CF8'; }}
                >
                  Ver todos →
                </Link>
              </div>

              <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                {bots.map((bot, idx) => {
                  const profilePicUrl = (bot as any).profilePicUrl;
                  const isConnected = (bot as any).connectionStatus === 'open';
                  const botName = bot.name || (bot as any).botName || 'Bot sin nombre';
                  const totalMsgs = (bot.messagesSent || 0) + (bot.messagesReceived || 0);

                  return (
                    <div key={bot.id} className="bot-row" style={{ animationDelay: `${0.35 + idx * 0.07}s` }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                        {/* Avatar */}
                        <div style={{ width:'40px', height:'40px', borderRadius:'12px', background:'rgba(107,99,240,0.15)', border:'1px solid rgba(107,99,240,0.25)', display:'flex', alignItems:'center', justifyItems:'center', justifyContent: 'center', color:'#818CF8', flexShrink:0, overflow:'hidden' }}>
                          {profilePicUrl ? (
                            <img src={profilePicUrl} alt={botName} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                          ) : (
                            <IconRobot size={20} stroke={1.5} />
                          )}
                        </div>

                        <div>
                          <p style={{ fontSize:'14px', fontWeight:700, color:'#E5E7EB', margin:0, lineHeight:1.2 }}>{botName}</p>
                          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginTop:'5px' }}>
                            <span style={{ display:'flex', alignItems:'center', gap:'4px', fontSize:'10px', fontWeight:700, borderRadius:'999px', padding:'2px 8px', border:'1px solid', ...(isConnected ? { color:'#34D399', background:'rgba(52,211,153,0.08)', borderColor:'rgba(52,211,153,0.2)' } : { color:'#FB7185', background:'rgba(244,63,94,0.08)', borderColor:'rgba(244,63,94,0.2)' }) }}>
                              <span style={{ width:'5px', height:'5px', borderRadius:'50%', background: isConnected ? '#10B981' : '#F43F5E', boxShadow: isConnected ? '0 0 6px rgba(16,185,129,1)' : '0 0 6px rgba(244,63,94,1)', animation: isConnected ? 'pulse-dot 2s infinite' : 'none' }} />
                              {isConnected ? 'Conectado' : 'Desconectado'}
                            </span>
                            <span style={{ display:'flex', alignItems:'center', gap:'3px', fontSize:'10px', color:'#4B5563', fontWeight:500 }}>
                              <IconClock size={11} stroke={2} />
                              Hoy
                            </span>
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign:'right' }}>
                        <p style={{ fontSize:'16px', fontWeight:900, color:'#E5E7EB', margin:0, fontFamily:"'Outfit',sans-serif" }}>{totalMsgs}</p>
                        <p style={{ fontSize:'9px', color:'#4B5563', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', margin:'2px 0 0' }}>Mensajes</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer summary */}
              <div style={{ marginTop:'auto', paddingTop:'20px', borderTop:'1px solid rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyItems: 'space-between', justifyContent:'space-between' }}>
                <span style={{ fontSize:'12px', color:'#4B5563', fontWeight:500 }}>
                  {bots.filter(b => (b as any).connectionStatus === 'open').length} de {bots.length} activos
                </span>
                <div style={{ display:'flex', gap:'4px' }}>
                  {bots.slice(0, 5).map((bot, i) => (
                    <div key={i} style={{ width:'6px', height:'6px', borderRadius:'50%', background: (bot as any).connectionStatus === 'open' ? '#10B981' : '#374151', boxShadow: (bot as any).connectionStatus === 'open' ? '0 0 6px rgba(16,185,129,0.7)' : 'none' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── StatCard ── */
function StatCard({ title, value, trend, isPositive, icon, color }: {
  title: string; value: string; trend: string; isPositive: boolean;
  icon: React.ReactNode; color: 'indigo'|'blue'|'purple'|'amber'|'emerald';
}) {
  const iconColors: Record<string, string> = {
    indigo:  'rgba(107,99,240,0.15)',
    blue:    'rgba(59,130,246,0.15)',
    purple:  'rgba(168,85,247,0.15)',
    amber:   'rgba(245,158,11,0.15)',
    emerald: 'rgba(16,185,129,0.15)',
  };
  const iconText: Record<string, string> = {
    indigo: '#818CF8', blue: '#60A5FA', purple: '#C084FC', amber: '#FBBF24', emerald: '#34D399',
  };
  const TrendIcon = trend === 'Estable' ? IconMinus : isPositive ? IconTrendingUp : IconTrendingDown;

  return (
    <div className="stat-card">
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'16px' }}>
        {/* Icon */}
        <div style={{ padding:'10px', borderRadius:'12px', background: iconColors[color], color: iconText[color], border:`1px solid ${iconText[color]}22` }}>
          {icon}
        </div>

        {/* Trend pill */}
        <span style={{
          display:'inline-flex', alignItems:'center', gap:'4px',
          fontSize:'11px', fontWeight:700, borderRadius:'999px', padding:'4px 10px',
          position:'relative', zIndex:1,
          ...(trend === 'Estable'
            ? { background:'rgba(255,255,255,0.07)', color:'#9CA3AF', border:'1px solid rgba(255,255,255,0.1)' }
            : isPositive
              ? { background:'rgba(16,185,129,0.1)', color:'#34D399', border:'1px solid rgba(16,185,129,0.2)' }
              : { background:'rgba(244,63,94,0.1)', color:'#FB7185', border:'1px solid rgba(244,63,94,0.2)' }
          )
        }}>
          <TrendIcon size={11} stroke={2.5} />
          {trend}
        </span>
      </div>

      <p style={{ fontSize:'12.5px', color:'#6B7280', fontWeight:600, margin:'0 0 6px', letterSpacing:'0.01em', position:'relative', zIndex:1 }}>{title}</p>
      <p className="stat-value" style={{ fontFamily:"'Outfit',sans-serif", fontSize:'clamp(26px,3vw,36px)', fontWeight:900, color:'#fff', margin:0, letterSpacing:'-0.03em', lineHeight:1, position:'relative', zIndex:1 }}>
        {value}
      </p>

      {/* Decorative corner glow */}
      <div style={{ position:'absolute', bottom:-20, right:-20, width:'80px', height:'80px', borderRadius:'50%', background:`radial-gradient(circle, ${iconText[color]}22 0%, transparent 70%)`, pointerEvents:'none' }} />
    </div>
  );
}
