import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import timeline from './timeline.json';

export const INK = '#1F1A2E';
export const FONT = "'Inter Display', 'Inter', sans-serif";
export const P = {
  pink: '#FF3D7F',
  yellow: '#FFD23F',
  cyan: '#3FB6E8',
  purple: '#6C3CE1',
  green: '#2BD46A',
  orange: '#FF8A3D',
  cream: '#FFF4E0',
};
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Fala = {id: string; f: string; t: string; from: number; dur: number; env: number[]};
export const FALAS = timeline.falas as Fala[];
export const CENAS = timeline.cenas as {id: string; from: number; dur: number}[];
export const TOTAL_FRAMES = timeline.total as number;

/* ----- contexto da cena: converte tempos globais das falas para o frame local ----- */
export const SceneCtx = createContext(0);
export const fala = (id: string) => {
  const f = FALAS.find((x) => x.id === id);
  if (!f) throw new Error('fala ' + id);
  return f;
};
/** início (frame local) de uma fala, + deslocamento em segundos */
export const useAt = () => {
  const off = useContext(SceneCtx);
  return (id: string, sec = 0) => fala(id).from - off + Math.round(sec * 30);
};
export const useEndOf = () => {
  const off = useContext(SceneCtx);
  return (id: string, sec = 0) => fala(id).from + fala(id).dur - off + Math.round(sec * 30);
};
/** abertura da boca para o falante (0..1) neste frame */
export const useTalk = (speaker: string) => {
  const off = useContext(SceneCtx);
  const g = useCurrentFrame() + off;
  for (const f of FALAS) {
    if (f.f === speaker && g >= f.from && g < f.from + f.dur) {
      const v = f.env[g - f.from] ?? 0;
      return v > 0.25 ? Math.min(1, v * 1.2) : 0;
    }
  }
  return 0;
};

/* ----- câmera: keyframes [frame, zoom, x, y] (x,y = ponto da cena no centro da tela) ----- */
export const Camera: React.FC<{keys: [number, number, number, number][]; children: React.ReactNode; shake?: number}> = ({keys, children, shake = 0}) => {
  const frame = useCurrentFrame();
  const fr = keys.map((k) => k[0]);
  const ease = {...clamp, easing: Easing.inOut(Easing.cubic)};
  const z = keys.length > 1 ? interpolate(frame, fr, keys.map((k) => k[1]), ease) : keys[0][1];
  const x = keys.length > 1 ? interpolate(frame, fr, keys.map((k) => k[2]), ease) : keys[0][2];
  const y = keys.length > 1 ? interpolate(frame, fr, keys.map((k) => k[3]), ease) : keys[0][3];
  const sx = shake ? Math.sin(frame * 2.1) * shake : 0;
  const sy = shake ? Math.cos(frame * 1.7) * shake : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 + sx}px, ${540 + sy}px) scale(${z}) translate(${-x}px, ${-y}px)`}}>{children}</div>
    </AbsoluteFill>
  );
};

/** posiciona um elemento no mundo pelo ponto de apoio (centro-baixo) */
export const At: React.FC<{x: number; y: number; children: React.ReactNode; scale?: number; flip?: boolean; style?: React.CSSProperties}> = ({x, y, children, scale = 1, flip = false, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${flip ? -scale : scale}, ${scale})`, transformOrigin: '50% 100%', ...style}}>{children}</div>
);

/* ----- Sistema da loja: telinha com cara ----- */
export const Sistema: React.FC<{talk: number; mood?: 'ok' | 'error' | 'party'; w?: number}> = ({talk, mood = 'ok', w = 300}) => {
  const frame = useCurrentFrame();
  const blink = frame % 95 < 4;
  const screen = mood === 'error' ? (frame % 10 < 5 ? '#FF4D4D' : '#B71C1C') : mood === 'party' ? `hsl(${(frame * 8) % 360} 90% 60%)` : '#3FE0D0';
  return (
    <svg viewBox="0 0 300 220" width={w}>
      <rect x={140} y={0} width={20} height={30} fill="#555" />
      <rect x={6} y={26} width={288} height={188} rx={26} fill="#2A2A35" stroke={INK} strokeWidth={6} />
      <rect x={24} y={44} width={252} height={140} rx={14} fill={screen} />
      <rect x={24} y={44} width={252} height={140} rx={14} fill="url(#scan)" opacity={0.25} />
      <defs>
        <pattern id="scan" width="4" height="6" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="#000" />
        </pattern>
      </defs>
      {mood === 'error' ? (
        <>
          <path d="M85 85 L115 115 M115 85 L85 115" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <path d="M185 85 L215 115 M215 85 L185 115" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        </>
      ) : (
        <>
          <rect x={86} y={blink ? 98 : 80} width={28} height={blink ? 4 : 36} rx={6} fill={INK} />
          <rect x={186} y={blink ? 98 : 80} width={28} height={blink ? 4 : 36} rx={6} fill={INK} />
        </>
      )}
      <rect x={110} y={148 - talk * 14} width={80} height={6 + talk * 28} rx={6} fill={INK} />
      <text x={150} y={206} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={14} fill="#bbb">
        SISTEMA LOGOLOGO™
      </text>
    </svg>
  );
};

/* ----- Legenda da fala atual ----- */
export const Subtitles: React.FC = () => {
  const g = useCurrentFrame();
  const f = FALAS.find((x) => g >= x.from && g < x.from + x.dur + 6);
  if (!f) return null;
  const who = f.f === 'N' ? 'NARRADOR' : f.f === 'Z' ? 'ZÉ' : 'SISTEMA';
  const col = f.f === 'N' ? P.yellow : f.f === 'Z' ? P.cyan : '#3FE0D0';
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{maxWidth: 1500, background: 'rgba(20,16,32,0.82)', borderRadius: 18, padding: '12px 26px', color: '#fff', fontSize: 34, fontWeight: 700, textAlign: 'center', lineHeight: 1.25}}>
        <span style={{color: col, fontWeight: 900, marginRight: 12}}>{who}:</span>
        {f.t}
      </div>
    </div>
  );
};

/* ----- Celular do Zé em primeiro plano (para as contas) ----- */
export const PhoneUI: React.FC<{show: number; title: string; children: React.ReactNode; color?: string; x?: number}> = ({show, title, children, color = P.purple, x = 1180}) => {
  const y = interpolate(show, [0, 1], [1200, 90]);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 640, height: 900, borderRadius: 70, background: '#15131D', border: `8px solid ${INK}`, boxShadow: '0 30px 60px rgba(0,0,0,0.35)', padding: 22, fontFamily: FONT, transform: `rotate(${(1 - show) * 8}deg)`}}>
      <div style={{width: '100%', height: '100%', borderRadius: 50, background: '#fff', overflow: 'hidden', position: 'relative'}}>
        <div style={{background: color, color: '#fff', fontWeight: 900, fontSize: 34, padding: '46px 36px 22px'}}>{title}</div>
        <div style={{padding: '26px 36px', color: INK}}>{children}</div>
      </div>
      <div style={{position: 'absolute', top: 34, left: '50%', marginLeft: -60, width: 120, height: 26, borderRadius: 13, background: '#15131D'}} />
    </div>
  );
};

/** aparece com mola simples (0..1) a partir de `at` */
export const useIn = (at: number, len = 14) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [at, at + len], [0, 1], clamp);
  return Easing.out(Easing.back(1.6))(t);
};
export const useOut = (at: number, len = 10) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [at, at + len], [1, 0], clamp);
};

/** Etiqueta (tag) */
export const Tag: React.FC<{text: string; sub?: string; color?: string; size?: number; textColor?: string}> = ({text, sub, color = P.yellow, size = 40, textColor = INK}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', background: color, color: textColor, padding: `${size * 0.25}px ${size * 0.55}px ${size * 0.25}px ${size * 1.05}px`, border: `${Math.max(3, size * 0.09)}px solid ${INK}`, borderRadius: size * 0.22, clipPath: 'polygon(13% 0, 100% 0, 100% 100%, 13% 100%, 0 50%)', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, whiteSpace: 'nowrap', position: 'relative'}}>
    <div style={{position: 'absolute', left: size * 0.34, top: '50%', width: size * 0.28, height: size * 0.28, marginTop: -size * 0.14, borderRadius: '50%', background: INK}} />
    <span>{text}</span>
    {sub ? <span style={{fontSize: size * 0.45, fontWeight: 700}}>{sub}</span> : null}
  </div>
);

/** Balão de pensamento/efeito tipo HQ */
export const Burst: React.FC<{text: string; color?: string; size?: number; rot?: number}> = ({text, color = P.yellow, size = 90, rot = -8}) => (
  <div style={{fontFamily: FONT, fontWeight: 900, fontSize: size, color, WebkitTextStroke: `${size * 0.07}px ${INK}`, paintOrder: 'stroke fill', transform: `rotate(${rot}deg)`, whiteSpace: 'nowrap', textShadow: `0 ${size * 0.08}px 0 ${INK}`}}>{text}</div>
);
