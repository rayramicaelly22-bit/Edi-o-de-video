import React from 'react';
import {useCurrentFrame} from 'remotion';

/** Zé, estilo cartoon de série. viewBox 300x600, pés em y≈590. */
export type Mood = 'happy' | 'excited' | 'shock' | 'sad' | 'proud' | 'determined' | 'confused';
export type Pose = 'idle' | 'wave' | 'phone' | 'armsUp' | 'point' | 'shrug' | 'walk' | 'rip';

const INK = '#1F1A2E';
const SKIN = '#F2B48A';
const SKIN_SH = '#DE9670';
const HAIR = '#2B1D17';
const HAIR_HI = '#5A3A2A';
const JEANS = '#3E5591';
const JEANS_SH = '#30447A';

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * k)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * k)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * k)));
  return `rgb(${r},${g},${b})`;
};

const Arm: React.FC<{side: 1 | -1; angle: number; elbow: number; color: string; children?: React.ReactNode}> = ({side, angle, elbow, color, children}) => {
  // ombro
  const sx = 150 + side * 68;
  const sy = 262;
  return (
    <g transform={`rotate(${-angle * side} ${sx} ${sy})`}>
      <rect x={sx - 19} y={sy - 10} width={38} height={88} rx={19} fill={color} stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${-elbow * side} ${sx} ${sy + 70})`}>
        <rect x={sx - 17} y={sy + 58} width={34} height={78} rx={17} fill={color} stroke={INK} strokeWidth={4} />
        <rect x={sx - 18} y={sy + 120} width={36} height={14} rx={6} fill={shade(color, 0.8)} stroke={INK} strokeWidth={3} />
        <circle cx={sx} cy={sy + 150} r={19} fill={SKIN} stroke={INK} strokeWidth={4} />
        <ellipse cx={sx - side * 14} cy={sy + 142} rx={7} ry={11} fill={SKIN} stroke={INK} strokeWidth={3} transform={`rotate(${side * 30} ${sx - side * 14} ${sy + 142})`} />
        {children}
      </g>
    </g>
  );
};

export const Ze: React.FC<{
  mood?: Mood;
  pose?: Pose;
  talk?: number; // 0..1 abertura da boca
  look?: number; // -1..1 direção do olhar
  height?: number;
  hoodie?: string;
  logo?: string;
  logoColor?: string;
  barcode?: number;
  gray?: number;
  name?: number; // 0..1 escrevendo "ZÉ" no peito
  phoneGlow?: boolean;
  extra?: React.ReactNode;
}> = ({mood = 'happy', pose = 'idle', talk = 0, look = 0, height = 600, hoodie = '#3FB6E8', logo, logoColor = '#1F1A2E', barcode = 0, gray = 0, name = 0, phoneGlow = true, extra}) => {
  const frame = useCurrentFrame();
  const blink = frame % 110 < 4 && mood !== 'shock';
  const breathe = Math.sin(frame / 14) * 2;
  const walk = pose === 'walk' ? Math.sin(frame / 5) : 0;
  const bounce = pose === 'walk' ? Math.abs(Math.sin(frame / 5)) * -8 : breathe;

  // braços por pose: [ângulo ombro, cotovelo]
  const sway = Math.sin(frame / 18) * 3;
  let L: [number, number] = [12 + sway, -6];
  let R: [number, number] = [12 - sway, -6];
  if (pose === 'wave') L = [150 + Math.sin(frame / 4) * 18, -30];
  if (pose === 'phone') R = [-20, -120];
  if (pose === 'armsUp') {
    L = [150 + Math.sin(frame / 3) * 10, 10];
    R = [150 + Math.cos(frame / 3) * 10, 10];
  }
  if (pose === 'point') R = [100, 0];
  if (pose === 'shrug') {
    L = [55, -100];
    R = [55, -100];
  }
  if (pose === 'walk') {
    L = [walk * 25 + 8, -10];
    R = [-walk * 25 + 8, -10];
  }
  if (pose === 'rip') {
    R = [130, -20];
    L = [20, -40];
  }

  const eyeH = blink ? 1.5 : mood === 'shock' ? 21 : mood === 'excited' ? 19 : 17;
  const eyeW = mood === 'shock' ? 18 : 15;
  const brow =
    mood === 'sad' ? {l: 'M92 112 Q108 104 124 112', r: 'M176 112 Q192 104 208 112', ry: 6} :
    mood === 'determined' ? {l: 'M92 106 L126 116', r: 'M208 106 L174 116', ry: 0} :
    mood === 'shock' ? {l: 'M92 96 Q108 86 124 96', r: 'M176 96 Q192 86 208 96', ry: 0} :
    mood === 'confused' ? {l: 'M92 104 Q108 96 124 104', r: 'M176 112 L208 106', ry: 0} :
    {l: 'M92 106 Q108 98 124 106', r: 'M176 106 Q192 98 208 106', ry: 0};

  // boca
  const open = Math.max(0, Math.min(1, talk));
  let mouth: React.ReactNode;
  if (open > 0.08) {
    const h = 6 + open * 26;
    const w = mood === 'shock' ? 18 : 24;
    mouth = (
      <g>
        <ellipse cx={150} cy={196} rx={w} ry={h / 2} fill="#5A1424" stroke={INK} strokeWidth={4} />
        <ellipse cx={150} cy={196 + h / 4} rx={w * 0.55} ry={h / 5} fill="#E5677A" />
        <rect x={150 - w * 0.6} y={196 - h / 2 + 1} width={w * 1.2} height={Math.min(7, h / 3)} rx={2} fill="#fff" />
      </g>
    );
  } else if (mood === 'shock') {
    mouth = <ellipse cx={150} cy={198} rx={13} ry={17} fill="#5A1424" stroke={INK} strokeWidth={4} />;
  } else if (mood === 'sad') {
    mouth = <path d="M128 204 Q150 188 172 204" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
  } else if (mood === 'determined' || mood === 'confused') {
    mouth = <path d="M134 198 Q150 202 168 194" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
  } else {
    mouth = (
      <g>
        <path d="M122 186 Q150 222 178 186 Q150 196 122 186 Z" fill="#5A1424" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M128 189 Q150 196 172 189 L170 194 Q150 199 130 194 Z" fill="#fff" />
      </g>
    );
  }

  const legSwing = walk * 18;

  return (
    <svg viewBox="0 0 300 600" height={height} style={{overflow: 'visible', filter: gray > 0 ? `grayscale(${gray}) brightness(${1 - gray * 0.15})` : undefined}}>
      <ellipse cx={150} cy={594} rx={95} ry={13} fill="rgba(0,0,0,0.18)" />
      <g transform={`translate(0 ${bounce})`}>
        {/* pernas */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`rotate(${legSwing * s} ${150 + s * 30} 420)`}>
            <path d={`M${150 + s * 30 - 26} 410 L${150 + s * 30 + 26} 410 L${150 + s * 30 + 22} 556 L${150 + s * 30 - 22} 556 Z`} fill={JEANS} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M${150 + s * 30 + (s > 0 ? 8 : -22)} 420 L${150 + s * 30 + (s > 0 ? 20 : -10)} 420 L${150 + s * 30 + (s > 0 ? 16 : -14)} 550 L${150 + s * 30 + (s > 0 ? 6 : -20)} 550 Z`} fill={JEANS_SH} />
            {/* tênis */}
            <path d={`M${150 + s * 30 - 30} 556 L${150 + s * 30 + 22} 556 Q${150 + s * 30 + 50 * (s > 0 ? 1 : 0.4)} 560 ${150 + s * 30 + 46 * (s > 0 ? 1 : 0.4)} 580 L${150 + s * 30 - 34} 580 Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <rect x={150 + s * 30 - 34} y={578} width={s > 0 ? 82 : 54} height={10} rx={4} fill="#E94F6E" stroke={INK} strokeWidth={3} />
          </g>
        ))}
        {/* braço de trás (esquerdo do Zé = direita da tela) */}
        <Arm side={1} angle={L[0]} elbow={L[1]} color={hoodie} />
        {/* capuz atrás do pescoço */}
        <path d="M95 248 Q150 214 205 248 L200 270 Q150 246 100 270 Z" fill={shade(hoodie, 0.75)} stroke={INK} strokeWidth={4} />
        {/* tronco (moletom) */}
        <path d="M86 256 Q150 232 214 256 L226 404 Q228 422 208 424 L92 424 Q72 422 74 404 Z" fill={hoodie} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M190 262 L214 264 L224 404 Q224 418 208 420 L200 420 Z" fill={shade(hoodie, 0.85)} />
        <rect x={80} y={398} width={140} height={24} rx={10} fill={shade(hoodie, 0.8)} stroke={INK} strokeWidth={4} />
        {/* bolso canguru */}
        <path d="M108 350 L192 350 L204 396 L96 396 Z" fill={shade(hoodie, 0.9)} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        {/* cordões */}
        <path d="M134 262 L130 306" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        <path d="M166 262 L170 306" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        {logo ? (
          <g>
            <rect x={98} y={296} width={104} height={44} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
            <text x={150} y={325} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={logo.length > 7 ? 15 : 20} fill={logoColor}>
              {logo}
            </text>
          </g>
        ) : null}
        {name > 0 ? (
          <g>
            <clipPath id="zeNameClip">
              <rect x={95} y={280} width={110 * name} height={80} />
            </clipPath>
            <text x={150} y={340} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke" clipPath="url(#zeNameClip)" transform="rotate(-5 150 320)">
              ZÉ
            </text>
          </g>
        ) : null}
        {barcode > 0 ? (
          <g>
            <clipPath id="zeBar">
              <rect x={70} y={250} width={160} height={175 * barcode} />
            </clipPath>
            <g clipPath="url(#zeBar)">
              <path d="M86 256 Q150 232 214 256 L226 404 Q228 422 208 424 L92 424 Q72 422 74 404 Z" fill="#fff" stroke={INK} strokeWidth={5} />
              {Array.from({length: 26}).map((_, i) => (
                <rect key={i} x={98 + i * 4} y={280} width={i % 3 === 0 ? 3 : i % 2 ? 1.5 : 2.2} height={100} fill={INK} />
              ))}
              <text x={150} y={402} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={14} fill={INK}>
                7 891234 567890
              </text>
            </g>
          </g>
        ) : null}
        {/* pescoço */}
        <rect x={132} y={226} width={36} height={30} fill={SKIN_SH} stroke={INK} strokeWidth={4} />
        {/* cabeça */}
        <g transform={`rotate(${pose === 'walk' ? walk * 2 : Math.sin(frame / 30) * 2} 150 230)`}>
          <ellipse cx={58} cy={160} rx={16} ry={22} fill={SKIN} stroke={INK} strokeWidth={4} />
          <ellipse cx={242} cy={160} rx={16} ry={22} fill={SKIN} stroke={INK} strokeWidth={4} />
          <path d="M62 140 Q60 46 150 42 Q240 46 238 140 Q238 236 150 238 Q62 236 62 140 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
          <path d="M210 120 Q236 150 222 196 Q206 226 170 234 Q214 200 210 120 Z" fill={SKIN_SH} opacity={0.6} />
          {/* cabelo */}
          <path d="M56 136 Q48 60 96 34 Q110 6 140 22 Q160 0 186 22 Q222 14 232 50 Q256 80 244 136 Q232 100 206 92 Q214 70 196 66 Q178 96 140 88 Q150 70 134 66 Q110 98 80 96 Q64 110 56 136 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M100 48 Q120 34 146 38" stroke={HAIR_HI} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M176 40 Q200 40 214 56" stroke={HAIR_HI} strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* sobrancelhas */}
          <path d={brow.l} stroke={HAIR} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={brow.r} stroke={HAIR} strokeWidth={8} fill="none" strokeLinecap="round" />
          {/* olhos */}
          {[108, 192].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy={140} rx={eyeW} ry={eyeH} fill="#fff" stroke={INK} strokeWidth={4} />
              {!blink ? (
                <>
                  <circle cx={cx + look * 6} cy={142} r={mood === 'shock' ? 6 : 9} fill="#6B3E26" />
                  <circle cx={cx + look * 6} cy={142} r={mood === 'shock' ? 3.5 : 5} fill={INK} />
                  <circle cx={cx + look * 6 + 3} cy={138} r={2.5} fill="#fff" />
                </>
              ) : null}
            </g>
          ))}
          {/* nariz e bochechas */}
          <path d="M146 152 Q138 170 150 172" stroke={SKIN_SH} strokeWidth={5} fill="none" strokeLinecap="round" />
          <ellipse cx={92} cy={176} rx={14} ry={8} fill="#F07F8C" opacity={0.45} />
          <ellipse cx={208} cy={176} rx={14} ry={8} fill="#F07F8C" opacity={0.45} />
          {mood === 'sad' && frame % 60 < 40 ? <path d="M88 158 Q84 172 90 176 Q96 172 88 158 Z" fill="#7FD3FF" stroke={INK} strokeWidth={2} /> : null}
          {mouth}
          {mood === 'confused' ? (
            <text x={250} y={70} fontFamily="Inter Display" fontWeight={900} fontSize={60} fill={INK}>
              ?
            </text>
          ) : null}
        </g>
        {/* braço da frente */}
        <Arm side={-1} angle={R[0]} elbow={R[1]} color={hoodie}>
          {pose === 'phone' ? (
            <g>
              <rect x={150 - 68 - 22} y={262 + 116} width={44} height={78} rx={8} fill="#222" stroke={INK} strokeWidth={4} />
              <rect x={150 - 68 - 18} y={262 + 122} width={36} height={64} rx={4} fill={phoneGlow ? '#9FE7FF' : '#333'} />
            </g>
          ) : null}
        </Arm>
        {extra}
      </g>
    </svg>
  );
};
