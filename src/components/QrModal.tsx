// Componente funcional sin import de React necesario

interface QrModalProps {
  qrData: { isPolling: boolean, base64?: string, botName?: string } | null;
  onClose: () => void;
}

export default function QrModal({ qrData, onClose }: QrModalProps) {
  if (!qrData) return null;

  return (
    <div className="max-w-md mx-auto bg-gradient-to-br from-[#111827] to-[#0A0A1A] rounded-[24px] border border-white/10 shadow-[0_16px_32px_rgba(0,0,0,0.4)] text-center relative overflow-hidden mt-10">
      
      {/* Destellos y Glows internos de la tarjeta */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6B63F0] to-transparent opacity-50"></div>
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-[#6B63F0]/20 blur-3xl rounded-full pointer-events-none"></div>

      <div className="pt-8 px-6 relative z-10">
        <h2 className="text-xl font-bold text-white tracking-tight">Conecta tu WhatsApp</h2>
        <p className="text-sm text-[#9CA3AF] mt-1">Escanea el código QR para vincular el bot</p>
      </div>

      <div className="p-8 flex flex-col items-center justify-center min-h-[300px] relative z-10">
        {qrData.isPolling ? (
          <div className="flex flex-col items-center text-center">
            <svg className="animate-spin h-10 w-10 text-[#818CF8] mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-white font-medium">Generando instancia en Evolution API...</p>
            <p className="text-xs text-[#6B7280] mt-2">Esto puede tardar unos segundos.</p>
          </div>
        ) : qrData.base64 ? (
          <div className="flex flex-col items-center animate-fade-in">
            <div className="relative p-4 bg-[#0A0A1A]/50 backdrop-blur-sm rounded-[20px] border border-white/10 shadow-[0_0_30px_rgba(107,99,240,0.2)] mb-6 flex items-center justify-center">
              {/* Esquinas decorativas tipo escáner de alta tecnología */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#818CF8] rounded-tl-[20px]"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#818CF8] rounded-tr-[20px]"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#818CF8] rounded-bl-[20px]"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#818CF8] rounded-br-[20px]"></div>
              
              {/* Magia CSS: invert convierte el fondo a negro, mix-blend-screen vuelve ese negro transparente */}
              <img 
                src={qrData.base64} 
                alt="QR Code" 
                className="w-56 h-56 object-contain invert mix-blend-screen opacity-90 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" 
              />
            </div>
            <p className="text-[#34D399] font-bold text-sm flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              ¡Código QR listo!
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center text-[#10B981] animate-fade-in">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 drop-shadow-[0_0_12px_rgba(16,185,129,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <h3 className="text-xl font-bold text-white tracking-tight">¡Bot conectado!</h3>
            <p className="text-[#34D399] mt-2 text-sm font-medium">La sesión de WhatsApp está activa.</p>
          </div>
        )}
      </div>

      <div className="p-5 border-t border-white/5 bg-[#0A0A1A]/50 flex justify-center relative z-10">
        <button onClick={onClose} className="w-full py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors shadow-sm">
          Cerrar y volver
        </button>
      </div>
    </div>
  );
}