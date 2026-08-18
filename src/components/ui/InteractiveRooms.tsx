'use client'

import React, { useState, useEffect, useRef } from 'react';

export function InteractiveRooms() {
  const [time, setTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let startTime: number | null = null;
    const duration = 10500; // 10.5 seconds loop (UI + 4s Video)

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) % duration;
      setTime(elapsed);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const t = time;

  // Compute states based on time
  const isDropdownOpen = t > 2200 && t < 3700;
  const isClean = t > 3700 && t < 10000;
  
  // Transition to video starts at 4500ms and goes back at 9500ms
  const showVideo = t > 4500 && t < 9500;

  // Auto-play the video when sliding in
  useEffect(() => {
    if (showVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(e => console.error('Autoplay blocked:', e));
      }
    } else if (!showVideo && videoRef.current) {
      if (!videoRef.current.paused) {
        videoRef.current.pause();
      }
    }
  }, [showVideo]);

  // Calculate mouse position (only matters during UI phase < 4500)
  let mouseX = 80;
  let mouseY = 80;
  let clickScale = 1;

  if (t < 1000) {
    mouseX = 80;
    mouseY = 80;
  } else if (t < 2000) {
    const progress = (t - 1000) / 1000;
    const ease = 1 - Math.pow(1 - progress, 3);
    mouseX = 80 - (80 - 25) * ease; // moving to 25% 
    mouseY = 80 - (80 - 90) * ease; // moving to 90% (dropdown button)
  } else if (t < 2200) {
    mouseX = 25;
    mouseY = 90;
    if (t > 2000 && t < 2100) clickScale = 0.8;
  } else if (t < 3000) {
    mouseX = 25;
    mouseY = 90;
  } else if (t < 3500) {
    const progress = (t - 3000) / 500;
    const ease = 1 - Math.pow(1 - progress, 3);
    mouseX = 25;
    mouseY = 90 - (90 - 72) * ease; // moving UP to 72% (Limpia y Lista option since menu opens upwards)
  } else if (t < 3700) {
    mouseX = 25;
    mouseY = 72;
    if (t > 3500 && t < 3600) clickScale = 0.8;
  } else if (t < 4500) {
    const progress = (t - 3700) / 800;
    const ease = 1 - Math.pow(1 - progress, 3);
    mouseX = 25 + (60 - 25) * ease;
    mouseY = 72 + (50 - 72) * ease;
  } else {
    mouseX = 60;
    mouseY = 50;
  }

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ backgroundColor: '#F5EFE4' }}>
      
      {/* Slider Wrapper (moves up to reveal video) */}
      <div 
        className="w-full h-[200%] flex flex-col transition-transform duration-1000 ease-in-out absolute top-0 left-0"
        style={{ transform: showVideo ? 'translateY(-50%)' : 'translateY(0%)' }}
      >
        
        {/* PAGE 1: The SaaS UI (50% of 200% height = 100% of visible container) */}
        <div className="w-full h-1/2 relative flex flex-col font-sans">
          
          {/* Header with KPIs */}
          <div className="border-b px-4 py-3 shrink-0 shadow-sm relative z-10 bg-white" style={{ borderColor: '#E5DCCB' }}>
            <div className="flex items-center gap-4 mb-2">
              <div className="font-sans font-bold text-sm" style={{ color: '#1C3A28' }}>Estado de Habitaciones</div>
            </div>
            
            <div className="grid grid-cols-4 gap-2 pb-0.5">
              {/* Ocupación */}
              <div className="bg-white p-2 rounded-xs border shadow-sm" style={{ borderColor: '#C9DCC9' }}>
                 <div className="text-[9px] font-bold text-primary-600 mb-0.5 tracking-wide">OCUPACIÓN</div>
                 <div className="text-xl font-black" style={{ color: '#1C3A28' }}>25%</div>
                 <div className="w-full bg-primary-100 h-1 mt-1.5 overflow-hidden">
                    <div className="bg-primary-600 h-full w-1/4"></div>
                 </div>
              </div>
              
              {/* Listas */}
              <div className="p-2 rounded-xs border shadow-sm transition-colors duration-500" style={{ borderColor: isClean ? '#A2C2A4' : '#E5DCCB', background: isClean ? '#F3F7F2' : 'white' }}>
                 <div className="text-[9px] font-bold flex items-center gap-1 mb-0.5 tracking-wide transition-colors duration-500" style={{ color: isClean ? '#33603F' : '#8A7A63' }}>
                   <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> 
                   LISTAS
                 </div>
                 <div className="text-xl font-black transition-colors duration-500" style={{ color: isClean ? '#1C3A28' : '#1C3A28' }}>
                   {isClean ? '3' : '2'}
                 </div>
              </div>
              
              {/* Sin limpieza */}
              <div className="p-2 rounded-xs border shadow-sm transition-colors duration-500" style={{ borderColor: !isClean ? '#E5A63F' : '#E5DCCB', background: !isClean ? '#FDF6EC' : 'white' }}>
                 <div className="text-[9px] font-bold flex items-center gap-1 mb-0.5 tracking-wide transition-colors duration-500" style={{ color: !isClean ? '#965F1C' : '#8A7A63' }}>
                   <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> 
                   SIN LIMPIEZA
                 </div>
                 <div className="text-xl font-black transition-colors duration-500" style={{ color: !isClean ? '#965F1C' : '#1C3A28' }}>
                   {isClean ? '0' : '1'}
                 </div>
              </div>

              {/* Urgencias */}
              <div className="p-2 rounded-xs border shadow-sm" style={{ borderColor: '#C2604D', background: '#FBF1EE' }}>
                 <div className="text-[9px] font-bold flex items-center gap-1 mb-0.5 tracking-wide" style={{ color: '#C2604D' }}>
                   <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> 
                   URGENCIAS
                 </div>
                 <div className="text-xl font-black" style={{ color: '#C2604D' }}>
                   0
                 </div>
              </div>
            </div>
          </div>

          {/* Grid container */}
          <div className="p-3 grid grid-cols-2 gap-3 flex-1 relative">
            
            {/* Room 1 (Occupied) */}
            <div className="rounded-xs border p-3 flex flex-col gap-1.5 shadow-sm bg-white" style={{ borderColor: '#E5A63F', background: '#FDF6EC' }}>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold" style={{ color: '#965F1C' }}>Cabaña Los Robles</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D99A2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              </div>
              <div className="text-xs font-medium" style={{ color: '#7A4C1D' }}>Ocupada por Familia Pérez</div>
              <div className="flex items-center gap-1 text-[9px] font-semibold" style={{ color: '#965F1C' }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z"/></svg>
                Memo · Confirmar salida 12:00
              </div>
              <div className="mt-auto pt-2 border-t flex" style={{ borderColor: '#F5D69F' }}>
                <div className="w-full p-1.5 rounded-xs border text-xs" style={{ borderColor: '#E5DCCB', background: '#FAF6EE', color: '#8A7A63' }}>Ocupada</div>
              </div>
            </div>

            {/* Room 2 (Clean) */}
            <div className="rounded-xs border p-3 flex flex-col gap-1.5 shadow-sm bg-white" style={{ borderColor: '#A2C2A4', background: '#F3F7F2' }}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold" style={{ color: '#33603F' }}>Cabaña Los Pinos</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold flex items-center gap-1" style={{ background: '#C9DCC9', color: '#264A31' }}>Lista</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#33603F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <div className="text-xs font-medium" style={{ color: '#264A31' }}>Disponible</div>
              <div className="mt-auto pt-2 border-t flex" style={{ borderColor: '#C9DCC9' }}>
                <div className="w-full p-1.5 rounded-xs border text-xs" style={{ borderColor: '#E5DCCB', background: '#FAF6EE', color: '#8A7A63' }}>Limpia y Lista</div>
              </div>
            </div>

            {/* Room 3 (Interactive Target) */}
            <div className="rounded-xs border p-3 flex flex-col gap-1.5 shadow-sm transition-colors duration-500 relative bg-white" style={{ 
                borderColor: isClean ? '#A2C2A4' : '#E5A63F', 
                background: isClean ? '#F3F7F2' : '#FDF6EC' 
              }}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold transition-colors duration-500" style={{ color: isClean ? '#33603F' : '#965F1C' }}>Cabaña Araucarias</span>
                  {isClean ? (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold flex items-center gap-1" style={{ background: '#C9DCC9', color: '#264A31' }}>Lista</span>
                  ) : (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold flex items-center gap-1" style={{ background: '#F5D69F', color: '#7A4C1D' }}>Sin Limpieza</span>
                  )}
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#33603F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <div className="text-xs font-medium transition-colors duration-500" style={{ color: isClean ? '#264A31' : '#7A4C1D' }}>Disponible</div>
              
              <div className="mt-auto pt-2 border-t flex transition-colors duration-500 relative" style={{ borderColor: isClean ? '#C9DCC9' : '#F5D69F' }}>
                <div className="w-full relative">
                  
                  {/* Dropdown Menu Overlay (Opens Upwards!) */}
                  <div className={`absolute bottom-full left-0 w-full mb-1 bg-white border border-stone-200 shadow-xl rounded-xs z-20 overflow-hidden transition-all duration-200 origin-bottom ${isDropdownOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
                    <div className="p-2 text-xs font-bold bg-accent-50 text-accent-700 cursor-pointer">Limpia y Lista</div>
                    <div className="p-2 text-xs font-medium text-stone-700 hover:bg-stone-50 cursor-pointer border-t border-stone-100">Limpieza Pendiente</div>
                    <div className="p-2 text-xs font-medium text-stone-700 hover:bg-stone-50 cursor-pointer border-t border-stone-100">En Mantenimiento</div>
                  </div>

                  <div className="w-full p-1.5 rounded-xs border bg-white flex justify-between items-center text-xs cursor-pointer shadow-sm transition-all" style={{ borderColor: '#E5DCCB', color: '#1C3A28' }}>
                    {isClean ? 'Limpia y Lista' : 'Limpieza Pendiente'}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                  
                </div>
              </div>
            </div>

            {/* Room 4 (Clean) */}
            <div className="rounded-xs border p-3 flex flex-col gap-1.5 shadow-sm bg-white" style={{ borderColor: '#A2C2A4', background: '#F3F7F2' }}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold" style={{ color: '#33603F' }}>Glamping Domo 1</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold flex items-center gap-1" style={{ background: '#C9DCC9', color: '#264A31' }}>Lista</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#33603F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <div className="text-xs font-medium" style={{ color: '#264A31' }}>Disponible</div>
              <div className="mt-auto pt-2 border-t flex" style={{ borderColor: '#C9DCC9' }}>
                <div className="w-full p-1.5 rounded-xs border text-xs" style={{ borderColor: '#E5DCCB', background: '#FAF6EE', color: '#8A7A63' }}>Limpia y Lista</div>
              </div>
            </div>
            
          </div>

          {/* The Mouse Cursor Overlay (Moves with Page 1) */}
          <div className="absolute z-50 pointer-events-none" style={{ left: mouseX + '%', top: mouseY + '%', transform: 'scale(' + clickScale + ')', transition: 'transform 0.1s, left 0.1s linear, top 0.1s linear' }}>
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white" stroke="#252A26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-lg -ml-1 -mt-1 absolute top-0 left-0">
                <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
                <path d="m13 13 6 6"/>
              </svg>
            </div>
          </div>
        </div>

        {/* PAGE 2: The Video Notification (50% of 200% height) */}
        <div className="w-full h-1/2 relative bg-stone-900 flex items-center justify-center overflow-hidden">
           <video 
              ref={videoRef}
              src="/videos/demo.mp4"
              className="w-full h-full object-cover opacity-90 transition-opacity duration-1000"
              style={{ opacity: showVideo ? 1 : 0 }}
              muted
              playsInline
              loop
           />
           
           {/* Subtle decorative overlay for the video to explain the action */}
           <div className="absolute top-8 left-0 right-0 flex justify-center z-10 transition-opacity duration-1000" style={{ opacity: showVideo && t > 5500 ? 1 : 0 }}>
             <div className="bg-white/10 backdrop-blur-md px-6 py-2 border border-white/20 text-white font-medium text-sm shadow-2xl flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse"></span>
                Notificación instantánea a tu equipo
             </div>
           </div>
        </div>
        
      </div>
    </div>
  );
}
