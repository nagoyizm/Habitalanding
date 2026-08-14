'use client';

import React, { useState, useEffect, useMemo, useSyncExternalStore } from 'react';

interface Cell {
  day: number;
  free: boolean;
}

// Octubre 2026 — 1 de octubre es jueves (offset 4). Ocupadas marcadas como no libres.
const OCT_2026_OCCUPIED = [3, 4, 5, 9, 10, 21, 22, 23, 27, 28, 29];
const PAST_DAYS = [1, 2, 3, 4, 5, 6, 7];
const ARRIVAL_DAY = 15;
const DEPARTURE_DAY = 18;

function buildCells(): Cell[] {
  const offset = 4;
  const days: Cell[] = [];
  for (let i = 0; i < offset; i++) days.push({ day: 0, free: false });
  for (let d = 1; d <= 31; d++) {
    days.push({ day: d, free: !OCT_2026_OCCUPIED.includes(d) });
  }
  return days;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function InteractivePublicBooking() {
  const [time, setTime] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
  const DURATION = 16000;

  useEffect(() => {
    if (reducedMotion) return;
    let frameId: number;
    let start: number | null = null;
    const animate = (ts: number) => {
      if (!start) start = ts;
      setTime((ts - start) % DURATION);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  const t = reducedMotion ? 11000 : time;

  // ── Fases ────────────────────────────────────────────────
  const isInitial = t < 2600 || t >= 14500;      // tarjetas centradas
  const isSelected = t >= 2600 && t < 9800;      // sidebar + calendario + form
  const isConfirm = t >= 9800 && t < 14500;      // pantalla de confirmación
  const hasArrival = t >= 5200;
  const hasDeparture = t >= 7000;
  const showForm = t >= 7000 && t < 9800;

  // ── Pasos del proceso ────────────────────────────────────
  const STEPS = ["Elige", "Cotiza", "Reserva"];
  const activeStep = isInitial ? 0 : isSelected ? 1 : 2;

  // ── Cursor ──────────────────────────────────────────────
  let mouseX = 80;
  let mouseY = 80;
  let clickScale = 1;
  let cursorOpacity = 0;

  const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
  const ease = (p: number) => 1 - Math.pow(1 - p, 3);

  const moveTo = (x: number, y: number, from: number, to: number, startX: number, startY: number) => {
    if (t < from) return { x: startX, y: startY };
    if (t >= to) return { x, y };
    return { x: lerp(startX, x, ease((t - from) / (to - from))), y: lerp(startY, y, ease((t - from) / (to - from))) };
  };

  // Posiciones (porcentajes del contenedor 560×420)
  const card1 = { x: 24, y: 56 };
  const calArrival = { x: 74, y: 60 };
  const calDeparture = { x: 38, y: 70 };
  const reserveBtn = { x: 83, y: 88 };

  let pos = { x: card1.x, y: card1.y };

  if (t < 1000) {
    cursorOpacity = 0;
  } else if (t < 2400) {
    cursorOpacity = 1;
    pos = moveTo(card1.x, card1.y, 1000, 2400, 50, 90);
  } else if (t < 2600) {
    pos = card1;
    if (t > 2400 && t < 2520) clickScale = 0.8;
  } else if (t < 4200) {
    pos = moveTo(calArrival.x, calArrival.y, 2600, 4200, card1.x, card1.y);
  } else if (t < 5200) {
    pos = calArrival;
  } else if (t < 5400) {
    pos = calArrival;
    if (t > 5200 && t < 5320) clickScale = 0.8;
  } else if (t < 6200) {
    pos = moveTo(calDeparture.x, calDeparture.y, 5400, 6200, calArrival.x, calArrival.y);
  } else if (t < 7000) {
    pos = calDeparture;
  } else if (t < 7200) {
    pos = calDeparture;
    if (t > 7000 && t < 7120) clickScale = 0.8;
  } else if (t < 8800) {
    pos = moveTo(reserveBtn.x, reserveBtn.y, 7200, 8800, calDeparture.x, calDeparture.y);
  } else if (t < 9600) {
    pos = reserveBtn;
    if (t > 8800 && t < 8920) clickScale = 0.8;
  } else if (t < 9800) {
    pos = reserveBtn;
  } else if (t < 14000) {
    pos = { x: 50, y: 46 };
    clickScale = 1;
  } else {
    cursorOpacity = 0;
  }

  mouseX = pos.x;
  mouseY = pos.y;

  if (reducedMotion) cursorOpacity = 0;

  const cells = useMemo(() => buildCells(), []);

  const orbs = useMemo(
    () => (
      <>
        <div className="absolute w-[420px] h-[420px] rounded-full pointer-events-none" style={{ top: '-120px', right: '-80px', background: 'radial-gradient(circle, rgba(46,190,100,0.32) 0%, transparent 62%)', filter: 'blur(48px)' }} />
        <div className="absolute w-[360px] h-[360px] rounded-full pointer-events-none" style={{ bottom: '-120px', left: '-90px', background: 'radial-gradient(circle, rgba(80,200,140,0.22) 0%, transparent 62%)', filter: 'blur(48px)' }} />
      </>
    ),
    []
  );

  return (
    <div className="relative w-full h-full overflow-hidden font-sans" aria-hidden="true" style={{ background: 'linear-gradient(135deg, #05140b 0%, #0c2618 50%, #081910 100%)' }}>
      {orbs}

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-4 z-20" style={{ background: 'rgba(6,20,12,0.75)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center justify-center w-7 h-7 rounded-full shrink-0" style={{ background: '#34d399', color: '#05140b' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold truncate" style={{ color: '#ffffff' }}>TU RECINTO</div>
            <div className="text-[8px] font-semibold truncate" style={{ color: 'rgba(255,255,255,0.55)' }}>• Reservas &amp; Cotización Directa</div>
          </div>
        </div>
        <div className="w-7 h-7 rounded-xs flex items-center justify-center shrink-0" style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }} title="Modo claro">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </div>
      </div>

      {/* ── VISTA INICIAL: Tarjetas centradas ──────────────── */}
      <div className="absolute inset-0 transition-all duration-500 z-10" style={{ top: 48, bottom: 40, opacity: isInitial ? 1 : 0, transform: isInitial ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.96)', pointerEvents: 'none' }}>
        <div className="text-center mt-5 mb-1">
          <div className="text-[15px] font-extrabold" style={{ color: '#ffffff' }}>Cotiza y Reserva tu Estancia</div>
          <div className="text-[9px] font-semibold mt-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Selecciona una opción para ver la disponibilidad en vivo</div>
        </div>

        <div className="flex justify-center gap-3 px-4 mt-3">
          {/* Tarjeta 1 — Cabaña Familiar */}
          <div className="flex-1 max-w-[170px] rounded-xs overflow-hidden" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(255,255,255,0.14)' }}>
            <div className="h-16 relative" style={{ background: 'linear-gradient(135deg, #1b4d32, #339c63)' }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h3c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Z"/><path d="M19 3h-3a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h3c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Z"/><path d="M3 16v3c0 1.1.9 2 2 2h3c1.1 0 2-.9 2-2v-3c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2Z"/><path d="M14 19h3c1.1 0 2-.9 2-2v-3c0-1.1-.9-2-2-2h-3c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2Z"/></svg>
              </div>
            </div>
            <div className="p-2.5">
              <div className="text-[10px] font-bold" style={{ color: '#ffffff' }}>Cabaña Familiar</div>
              <div className="text-[8px] mt-0.5 leading-snug" style={{ color: 'rgba(255,255,255,0.55)' }}>Completa para 5 personas</div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[8px] font-bold px-1.5 py-0.5" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}>Máx 5</span>
                <span className="text-[10px] font-extrabold" style={{ color: '#34d399' }}>$65.000<span className="text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>/noche</span></span>
              </div>
            </div>
          </div>

          {/* Tarjeta 2 — Suite Termal */}
          <div className="flex-1 max-w-[170px] rounded-xs overflow-hidden" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(255,255,255,0.14)' }}>
            <div className="h-16 relative" style={{ background: 'linear-gradient(135deg, #0f3d2e, #1b7a55)' }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12h-1a3 3 0 0 1 0-6h6a3 3 0 0 1 0 6h-1"/><path d="M5 12a1 1 0 0 1 0 2h14a1 1 0 0 1 0 2H5"/><path d="M6 16h3"/><path d="M12 16h3"/></svg>
              </div>
            </div>
            <div className="p-2.5">
              <div className="text-[10px] font-bold" style={{ color: '#ffffff' }}>Suite Termal</div>
              <div className="text-[8px] mt-0.5 leading-snug" style={{ color: 'rgba(255,255,255,0.55)' }}>Jacuzzi privado incluido</div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[8px] font-bold px-1.5 py-0.5" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}>Máx 3</span>
                <span className="text-[10px] font-extrabold" style={{ color: '#34d399' }}>$48.000<span className="text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>/noche</span></span>
              </div>
            </div>
          </div>

          {/* Tarjeta 3 — Cabaña Rústica */}
          <div className="flex-1 max-w-[170px] rounded-xs overflow-hidden" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(255,255,255,0.14)' }}>
            <div className="h-16 relative" style={{ background: 'linear-gradient(135deg, #2d1b0f, #7a4a1b)' }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20h18"/><path d="M5 20V8a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12"/><path d="M9 20v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><path d="M2 8 6 4l4 4"/><path d="M18 8l4-4 2 2"/></svg>
              </div>
            </div>
            <div className="p-2.5">
              <div className="text-[10px] font-bold" style={{ color: '#ffffff' }}>Cabaña Rústica</div>
              <div className="text-[8px] mt-0.5 leading-snug" style={{ color: 'rgba(255,255,255,0.55)' }}>Rodeada de bosque nativo</div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[8px] font-bold px-1.5 py-0.5" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}>Máx 4</span>
                <span className="text-[10px] font-extrabold" style={{ color: '#34d399' }}>$52.000<span className="text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>/noche</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── VISTA SELECCIONADA: sidebar + calendario + form ── */}
      <div className="absolute inset-x-0 bottom-9 top-12 transition-all duration-500 z-10" style={{ opacity: isSelected ? 1 : 0, transform: isSelected ? 'translateX(0)' : 'translateX(30px)', pointerEvents: 'none' }}>
        <div className="flex gap-3 p-3 h-full">

          {/* Sidebar: tarjeta seleccionada + colapsadas */}
          <div className="w-[150px] shrink-0 flex flex-col gap-2">
            <div className="rounded-xs overflow-hidden" style={{ background: 'rgba(52,211,153,0.12)', border: '1.5px solid #34d399' }}>
              <div className="h-9 relative" style={{ background: 'linear-gradient(135deg, #1b4d32, #339c63)' }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h3c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Z"/><path d="M19 3h-3a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h3c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Z"/><path d="M3 16v3c0 1.1.9 2 2 2h3c1.1 0 2-.9 2-2v-3c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2Z"/><path d="M14 19h3c1.1 0 2-.9 2-2v-3c0-1.1-.9-2-2-2h-3c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2Z"/></svg>
                </div>
              </div>
              <div className="p-2">
                <div className="text-[9px] font-bold flex items-center gap-1" style={{ color: '#ffffff' }}>Cabaña Familiar
                  <span className="ml-auto text-[8px] font-extrabold px-1 py-0.5" style={{ background: '#34d399', color: '#05140b' }}>Elegido</span>
                </div>
                <div className="text-[9px] font-extrabold mt-0.5" style={{ color: '#34d399' }}>$65.000</div>
              </div>
            </div>

            <div className="rounded-xs p-2" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <div className="text-[8px] font-bold" style={{ color: 'rgba(255,255,255,0.75)' }}>Suite Termal</div>
              <div className="text-[8px] font-extrabold" style={{ color: 'rgba(255,255,255,0.5)' }}>$48.000</div>
            </div>
            <div className="rounded-xs p-2" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <div className="text-[8px] font-bold" style={{ color: 'rgba(255,255,255,0.75)' }}>Cabaña Rústica</div>
              <div className="text-[8px] font-extrabold" style={{ color: 'rgba(255,255,255,0.5)' }}>$52.000</div>
            </div>
          </div>

          {/* Columna derecha: calendario + form */}
          <div className="flex-1 flex flex-col gap-2 min-w-0">
            {/* Calendario */}
            <div className="flex-1 rounded-xs p-2.5" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(255,255,255,0.14)', transition: 'all 500ms', transform: showForm ? 'scale(0.92) translateY(-4px)' : 'scale(1)' }}>
              <div className="text-[9px] font-bold mb-1.5" style={{ color: '#ffffff' }}>Disponibilidad — Cabaña Familiar</div>

              {/* Fechas + ocupantes */}
              <div className="grid grid-cols-2 gap-1.5 mb-1.5">
                <div className="rounded-xs px-2 py-1" style={{ border: '1px solid rgba(52,211,153,0.3)' }}>
                  <div className="text-[8px] font-bold uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>Check-In</div>
                  <div className="text-[9px] font-bold" style={{ color: '#ffffff' }}>{hasArrival ? '15 oct' : '—'}</div>
                </div>
                <div className="rounded-xs px-2 py-1" style={{ border: '1px solid rgba(52,211,153,0.3)' }}>
                  <div className="text-[8px] font-bold uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>Check-Out</div>
                  <div className="text-[9px] font-bold" style={{ color: '#ffffff' }}>{hasDeparture ? '18 oct' : '—'}</div>
                </div>
              </div>

              {/* Nav mes */}
              <div className="flex items-center justify-between mb-1">
                <div className="w-5 h-5 rounded-xs flex items-center justify-center" style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </div>
                <span className="text-[9px] font-bold" style={{ color: '#ffffff' }}>Octubre 2026</span>
                <div className="w-5 h-5 rounded-xs flex items-center justify-center" style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </div>
              </div>

              {/* Leyenda */}
              <div className="flex gap-2 mb-1">
                <span className="flex items-center gap-1 text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}><span className="w-1.5 h-1.5 rounded-full" style={{ background: '#34d399' }} /> Libre</span>
                <span className="flex items-center gap-1 text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}><span className="w-1.5 h-1.5 rounded-full" style={{ background: '#f87171' }} /> Ocupado</span>
                <span className="flex items-center gap-1 text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}><span className="w-1.5 h-1.5 rounded-full" style={{ background: '#ffffff' }} /> Selección</span>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-7 gap-[3px]">
                {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((d, i) => (
                  <div key={i} className="text-center text-[8px] font-bold" style={{ color: 'rgba(255,255,255,0.4)' }}>{d}</div>
                ))}
                {cells.map((c, i) => {
                  if (c.day === 0) return <div key={i} />;

                  const isPast = PAST_DAYS.includes(c.day);
                  const isArrival = c.day === ARRIVAL_DAY && hasArrival;
                  const isDeparture = c.day === DEPARTURE_DAY && hasDeparture;
                  const isRange = hasArrival && hasDeparture && c.day > ARRIVAL_DAY && c.day < DEPARTURE_DAY;

                  let bg = 'transparent';
                  let color = 'rgba(255,255,255,0.65)';
                  if (isPast) { bg = 'rgba(255,255,255,0.05)'; color = 'rgba(255,255,255,0.28)'; }
                  else if (isArrival || isDeparture) { bg = '#34d399'; color = '#05140b'; }
                  else if (isRange) { bg = 'rgba(52,211,153,0.3)'; color = '#d1fae5'; }
                  else if (c.free) { bg = 'rgba(52,211,153,0.14)'; color = '#6ee7b7'; }
                  else { bg = 'rgba(248,113,113,0.14)'; color = '#fca5a5'; }

                  return (
                    <div key={i} className="h-[18px] rounded-xs flex items-center justify-center text-[8px] font-bold" style={{ background: bg, color, border: isArrival || isDeparture ? '1px solid #34d399' : 'none' }}>
                      {c.day}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Formulario del huésped */}
            <div className="rounded-xs p-2.5" style={{ background: 'rgba(16,36,24,0.6)', border: '1px solid rgba(52,211,153,0.3)', boxShadow: '0 12px 30px rgba(0,0,0,0.35)', transition: 'all 600ms cubic-bezier(0.22, 1, 0.36, 1)', opacity: showForm ? 1 : 0, transform: showForm ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.95)', pointerEvents: 'none' }}>
              <div className="text-[9px] font-bold mb-1.5" style={{ color: '#ffffff' }}>Datos del Huésped &amp; Confirmación</div>

              <div className="flex items-center justify-between mb-1.5 rounded-xs px-2 py-1" style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.25)' }}>
                <span className="text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.7)' }}>3 noches (15 al 18 oct)</span>
                <span className="text-[10px] font-extrabold" style={{ color: '#34d399' }}>$195.000</span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 mb-1.5">
                <div className="rounded-xs px-2 py-1" style={{ border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.04)' }}>
                  <div className="text-[8px] font-bold uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>Nombre</div>
                  <div className="text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>Juan Pérez</div>
                </div>
                <div className="rounded-xs px-2 py-1" style={{ border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.04)' }}>
                  <div className="text-[8px] font-bold uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>WhatsApp</div>
                  <div className="text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>+56 9 1234 5678</div>
                </div>
              </div>

              <div className="w-full py-1.5 rounded-xs text-[9px] font-extrabold" style={{ background: 'linear-gradient(90deg, #1b4d32, #339c63)', color: '#ffffff', border: '1px solid rgba(52,211,153,0.4)' }}>
                Reservar Ahora
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONFIRMACIÓN ───────────────────────────────────── */}
      <div className="absolute inset-x-0 bottom-9 top-12 z-20 flex items-center justify-center px-4 transition-all duration-500" style={{ opacity: isConfirm ? 1 : 0, transform: isConfirm ? 'scale(1)' : 'scale(0.94)', pointerEvents: 'none' }}>
        <div className="w-full max-w-[320px] rounded-xs p-3 text-center" style={{ background: 'rgba(13,30,21,0.92)', border: '1px solid rgba(52,211,153,0.35)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
          <div className="mx-auto w-8 h-8 rounded-full flex items-center justify-center mb-1.5" style={{ background: 'rgba(52,211,153,0.15)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <div className="text-[12px] font-extrabold leading-tight" style={{ color: '#ffffff' }}>¡Tu Reserva ha sido Registrada!</div>
          <div className="mt-0.5 text-[8px] font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>Cabaña Familiar · 15 al 18 oct · 3 noches</div>

          <div className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 text-[8px] font-extrabold" style={{ background: '#34d399', color: '#05140b' }}>
            Reserva N° #1042
          </div>

          <div className="mt-2 rounded-xs px-2.5 py-1.5 text-left" style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <div className="flex justify-between text-[8px] font-semibold mb-0.5"><span style={{ color: 'rgba(255,255,255,0.55)' }}>Huésped</span><span style={{ color: 'rgba(255,255,255,0.85)' }}>Juan Pérez</span></div>
            <div className="flex justify-between text-[8px] font-semibold mb-0.5"><span style={{ color: 'rgba(255,255,255,0.55)' }}>Total estadía</span><span style={{ color: '#34d399', fontWeight: 800 }}>$195.000</span></div>
            <div className="flex justify-between text-[8px] font-semibold"><span style={{ color: 'rgba(255,255,255,0.55)' }}>Confirmación</span><span style={{ color: '#6ee7b7' }}>WhatsApp enviado</span></div>
          </div>

          <div className="w-full mt-2 py-1 rounded-xs text-[8px] font-bold flex items-center justify-center gap-1.5" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff' }}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            Copiar Resumen de Reserva
          </div>
        </div>
      </div>

      {/* ── Pasos del proceso (timeline con etiquetas) ─────── */}
      <div className="absolute inset-x-2 bottom-1.5 z-40">
        {/* Etiquetas de los pasos */}
        <div className="flex items-center justify-between px-1">
          {STEPS.map((label, i) => {
            const isActive = i === activeStep;
            const isReached = i < activeStep;
            return (
              <span
                key={label}
                className="text-[10px] font-extrabold uppercase tracking-wide transition-all duration-300"
                style={{
                  color: isActive ? '#EEBE6C' : isReached ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.3)',
                  transform: isActive ? 'translateY(-2px)' : 'translateY(0)'
                }}
              >
                {label}
              </span>
            );
          })}
        </div>
        {/* Barra de progreso */}
        <div className="mt-1 h-[4px] w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.14)' }}>
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%`, background: 'linear-gradient(90deg, #D99A2B, #EEBE6C)' }}
          />
        </div>
      </div>

      {/* ── Cursor ─────────────────────────────────────────── */}
      <div className="absolute z-50 pointer-events-none transition-all duration-300 ease-linear" style={{ left: mouseX + '%', top: mouseY + '%', opacity: cursorOpacity, transform: `translate(-4px, -4px) scale(${clickScale})` }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="white" stroke="#252A26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-lg">
          <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
          <path d="m13 13 6 6"/>
        </svg>
      </div>
    </div>
  );
}
