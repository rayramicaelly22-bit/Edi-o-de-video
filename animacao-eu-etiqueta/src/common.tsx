import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = {
  cream: '#FFF4E0',
  ink: '#1B1B2F',
  pink: '#FF3D7F',
  yellow: '#FFD23F',
  cyan: '#2EC4F1',
  purple: '#6C3CE1',
  green: '#2BD46A',
  orange: '#FF8A3D',
  skin: '#FFCB9A',
  white: '#FFFFFF',
};

export const FONT = "'Inter Display', 'Inter', sans-serif";

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const useSpring = (delay = 0, damping = 12, stiffness = 140) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness}});
};

/** Fundo colorido com bolinhas que deslizam devagar. */
export const Bg: React.FC<{color: string; dot?: string; children?: React.ReactNode}> = ({color, dot = 'rgba(0,0,0,0.06)', children}) => {
  const frame = useCurrentFrame();
  const off = (frame * 0.6) % 60;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        backgroundImage: `radial-gradient(${dot} 4px, transparent 5px)`,
        backgroundSize: '60px 60px',
        backgroundPosition: `${off}px ${off}px`,
        fontFamily: FONT,
        color: C.ink,
        overflow: 'hidden',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Aparece com mola (escala) a partir de `delay`, e some a partir de `out` (se informado). */
export const Pop: React.FC<{delay?: number; out?: number; style?: React.CSSProperties; children: React.ReactNode; rotate?: number}> = ({delay = 0, out, style, children, rotate = 0}) => {
  const frame = useCurrentFrame();
  const s = useSpring(delay, 10, 160);
  const o = out === undefined ? 1 : interpolate(frame, [out, out + 8], [1, 0], clamp);
  if (frame < delay) return null;
  return (
    <div style={{position: 'absolute', transform: `scale(${s * (out !== undefined && frame > out ? o : 1)}) rotate(${rotate}deg)`, opacity: o, ...style}}>
      {children}
    </div>
  );
};

/** Texto em que as palavras entram uma a uma. */
export const Words: React.FC<{text: string; delay?: number; step?: number; style?: React.CSSProperties; highlight?: string[]; hlColor?: string}> = ({text, delay = 0, step = 4, style, highlight = [], hlColor = C.pink}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: '0 0.28em', ...style}}>
      {words.map((w, i) => {
        const s = spring({frame: frame - delay - i * step, fps, config: {damping: 14, stiffness: 180}});
        const hl = highlight.some((h) => w.replace(/[.,!?:…"]/g, '') === h);
        return (
          <span key={i} style={{display: 'inline-block', opacity: s, transform: `translateY(${(1 - s) * 40}px)`, color: hl ? hlColor : undefined}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Etiqueta de roupa/preço. */
export const Tag: React.FC<{text: string; color?: string; textColor?: string; size?: number; sub?: string}> = ({text, color = C.yellow, textColor = C.ink, size = 40, sub}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: size * 0.4,
      background: color,
      color: textColor,
      padding: `${size * 0.3}px ${size * 0.6}px ${size * 0.3}px ${size * 0.4}px`,
      borderRadius: size * 0.25,
      border: `${Math.max(3, size * 0.1)}px solid ${C.ink}`,
      clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)',
      paddingLeft: size * 1.1,
      fontWeight: 900,
      fontSize: size,
      fontFamily: FONT,
      whiteSpace: 'nowrap',
      position: 'relative',
      lineHeight: 1.05,
      flexDirection: 'column',
    }}
  >
    <div style={{position: 'absolute', left: size * 0.35, top: '50%', width: size * 0.3, height: size * 0.3, marginTop: -size * 0.15, borderRadius: '50%', background: C.ink}} />
    <span>{text}</span>
    {sub ? <span style={{fontSize: size * 0.45, fontWeight: 700}}>{sub}</span> : null}
  </div>
);

/** Número que conta de `from` até `to`. */
export const Counter: React.FC<{from: number; to: number; start: number; dur: number; decimals?: number; prefix?: string; suffix?: string}> = ({from, to, start, dur, decimals = 0, prefix = '', suffix = ''}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + dur], [0, 1], clamp);
  const eased = 1 - Math.pow(1 - t, 3);
  const v = from + (to - from) * eased;
  const s = v.toFixed(decimals).replace('.', ',');
  return (
    <span>
      {prefix}
      {s}
      {suffix}
    </span>
  );
};

/** Cartão de citação do poema. */
export const Quote: React.FC<{lines: string[]; delay: number; out?: number; style?: React.CSSProperties}> = ({lines, delay, out, style}) => (
  <Pop delay={delay} out={out} style={style}>
    <div style={{background: C.white, border: `6px solid ${C.ink}`, borderRadius: 24, padding: '28px 40px', boxShadow: `12px 12px 0 ${C.ink}`, maxWidth: 900}}>
      <div style={{fontSize: 30, fontWeight: 900, color: C.purple, marginBottom: 8}}>O POEMA DIZ:</div>
      {lines.map((l, i) => (
        <div key={i} style={{fontSize: 42, fontStyle: 'italic', fontWeight: 600, lineHeight: 1.25}}>
          {l}
        </div>
      ))}
      <div style={{fontSize: 24, marginTop: 12, fontWeight: 600, opacity: 0.7}}>— Carlos Drummond de Andrade, "Eu, etiqueta"</div>
    </div>
  </Pop>
);

/** Faixa de legenda grande, estilo vídeo de TikTok. */
export const Caption: React.FC<{text: string; delay: number; out?: number; bg?: string; color?: string; style?: React.CSSProperties; size?: number}> = ({text, delay, out, bg = C.ink, color = C.yellow, style, size = 54}) => (
  <Pop delay={delay} out={out} style={{left: 0, right: 0, display: 'flex', justifyContent: 'center', ...style}}>
    <div style={{background: bg, color, fontWeight: 900, fontSize: size, padding: '14px 30px', borderRadius: 18, textAlign: 'center', maxWidth: 1600}}>{text}</div>
  </Pop>
);

/** Tremidinha para impacto. */
export const useShake = (at: number, dur = 10, amp = 14) => {
  const frame = useCurrentFrame();
  if (frame < at || frame > at + dur) return 0;
  const k = 1 - (frame - at) / dur;
  return Math.sin(frame * 2.3) * amp * k;
};
