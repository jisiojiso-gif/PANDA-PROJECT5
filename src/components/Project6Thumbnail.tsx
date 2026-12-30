import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { WatermarkTextureLayer } from './BrandBackground';
import { PROJECT6_HEADER_FONT } from './QuizChrome';

interface ImposterSlot {
  r: number;
  c: number;
  src: string;
}

interface Project6ThumbnailConfig {
  background: string;
  mainSrc: string;
  magnified: ImposterSlot;
  hiddenImposters: ImposterSlot[];
}

/**
 * Crisp metallic-bezel magnifying glass centered over the magnified cell.
 * Modeled directly after the Ep02 Strawberry Thumbnail lens & handle style.
 */
const MagnifyingGlassOverlay: React.FC = () => (
  <svg
    width="260"
    height="260"
    viewBox="0 0 260 260"
    style={{
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-150px, -110px)',
      overflow: 'visible',
      pointerEvents: 'none',
      filter: 'drop-shadow(0 10px 14px rgba(7, 15, 42, 0.42))',
      zIndex: 18,
    }}
  >
    <defs>
      <linearGradient id="thumbLensRim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="35%" stopColor="#64748B" />
        <stop offset="70%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="thumbHandleGrip" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="50%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <radialGradient id="thumbGlassTint" cx="42%" cy="38%" r="62%">
        <stop offset="0%" stopColor="rgba(255, 255, 255, 0.10)" />
        <stop offset="70%" stopColor="rgba(219, 234, 254, 0.12)" />
        <stop offset="100%" stopColor="rgba(147, 197, 253, 0.34)" />
      </radialGradient>
    </defs>

    {/* Metallic neck connecting lens at (150, 110) down-left toward handle */}
    <line
      x1="97"
      y1="163"
      x2="77"
      y2="183"
      stroke="#0F172A"
      strokeWidth="22"
      strokeLinecap="butt"
    />
    <line
      x1="97"
      y1="163"
      x2="77"
      y2="183"
      stroke="#94A3B8"
      strokeWidth="15"
      strokeLinecap="butt"
    />

    {/* Rounded dark metallic handle */}
    <line
      x1="78"
      y1="182"
      x2="26"
      y2="234"
      stroke="#070D1D"
      strokeWidth="29"
      strokeLinecap="round"
    />
    <line
      x1="78"
      y1="182"
      x2="26"
      y2="234"
      stroke="url(#thumbHandleGrip)"
      strokeWidth="21"
      strokeLinecap="round"
    />
    {/* Subtle highlight streak along handle */}
    <line
      x1="72"
      y1="180"
      x2="30"
      y2="222"
      stroke="rgba(226, 232, 240, 0.35)"
      strokeWidth="4"
      strokeLinecap="round"
    />

    {/* Translucent lens glass tint */}
    <circle cx="150" cy="110" r="76" fill="url(#thumbGlassTint)" />

    {/* Specular glass reflections */}
    <path
      d="M 103 78 A 56 56 0 0 1 168 54"
      fill="none"
      stroke="rgba(255, 255, 255, 0.72)"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <circle cx="185" cy="65" r="4.5" fill="rgba(255, 255, 255, 0.75)" />

    {/* Outer dark stroke -> Metallic rim -> Inner dark ring */}
    <circle cx="150" cy="110" r="80" fill="none" stroke="#0F172A" strokeWidth="18" />
    <circle cx="150" cy="110" r="80" fill="none" stroke="url(#thumbLensRim)" strokeWidth="11" />
    <circle cx="150" cy="110" r="74" fill="none" stroke="#1E293B" strokeWidth="3" />
  </svg>
);

const Project6ThumbnailTemplate: React.FC<Project6ThumbnailConfig> = ({
  background,
  mainSrc,
  magnified,
  hiddenImposters,
}) => {
  const rows = 4;
  const cols = 8;

  const hiddenMap = new Map<string, string>();
  for (const imp of hiddenImposters) {
    hiddenMap.set(`${imp.r}-${imp.c}`, imp.src);
  }

  return (
    <AbsoluteFill
      style={{
        background,
        overflow: 'hidden',
      }}
    >
      {/* Scaled Brand Emoji Watermark */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: 'scale(0.6667)',
          transformOrigin: 'top left',
          width: 1920,
          height: 1080,
          pointerEvents: 'none',
        }}
      >
        <WatermarkTextureLayer opacity={0.075} variant="project6" />
      </div>

      {/* Top Viral Headline: FIND OTHER [3] IMPOSTERS (matching Ep02 Strawberry Thumbnail) */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 24,
          right: 24,
          height: 118,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
          zIndex: 20,
        }}
      >
        <span
          style={{
            fontFamily: PROJECT6_HEADER_FONT,
            fontSize: 92,
            letterSpacing: 2,
            lineHeight: 1,
            color: '#FFFFFF',
            WebkitTextStroke: '18px #070C24',
            paintOrder: 'stroke fill',
            filter: 'drop-shadow(0 8px 0 rgba(3, 7, 26, 0.65))',
          }}
        >
          FIND OTHER
        </span>

        {/* Highlighted "3" Box */}
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 96,
            height: 96,
            borderRadius: 22,
            background: 'linear-gradient(180deg, #FFE135 0%, #F59E0B 100%)',
            border: '5px solid #FFFFFF',
            boxShadow:
              '0 0 0 5px #070C24, 0 10px 0 rgba(3, 7, 26, 0.65), inset 0 3px 6px rgba(255,255,255,0.45)',
            fontFamily: PROJECT6_HEADER_FONT,
            fontSize: 82,
            lineHeight: 1,
            color: '#FFFFFF',
            WebkitTextStroke: '12px #070C24',
            paintOrder: 'stroke fill',
          }}
        >
          3
        </span>

        <span
          style={{
            fontFamily: PROJECT6_HEADER_FONT,
            fontSize: 96,
            letterSpacing: 2,
            lineHeight: 1,
            color: '#FFE135',
            WebkitTextStroke: '18px #070C24',
            paintOrder: 'stroke fill',
            filter: 'drop-shadow(0 8px 0 rgba(3, 7, 26, 0.65))',
          }}
        >
          IMPOSTERS
        </span>
      </div>

      {/* Center White Card Packed with 8x4 Emoji Grid */}
      <div
        style={{
          position: 'absolute',
          top: 132,
          left: 34,
          right: 34,
          bottom: 30,
          backgroundColor: '#FFFFFF',
          borderRadius: 30,
          border: '7px solid #E2E8F0',
          boxShadow: '0 16px 40px rgba(4, 10, 44, 0.55)',
          padding: '10px 12px 22px 12px',
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gap: 2,
          alignItems: 'center',
          justifyItems: 'center',
          zIndex: 5,
        }}
      >
        {Array.from({ length: rows * cols }).map((_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const isMagnified = r === magnified.r && c === magnified.c;
          const hiddenSrc = hiddenMap.get(`${r}-${c}`);
          const src = isMagnified ? magnified.src : hiddenSrc ?? mainSrc;

          return (
            <div
              key={`${r}-${c}`}
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'visible',
                zIndex: isMagnified ? 15 : 1,
              }}
            >
              <Img
                src={staticFile(src)}
                style={{
                  width: '94%',
                  height: '94%',
                  objectFit: 'contain',
                  transform: isMagnified ? 'scale(1.14)' : 'scale(1.0)',
                  filter: 'drop-shadow(0 3px 5px rgba(15, 23, 42, 0.14))',
                  zIndex: isMagnified ? 10 : 1,
                }}
              />
              {isMagnified && <MagnifyingGlassOverlay />}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Thumbnail 1 (Royal Blue — Quiz #2 Shark) */
export const Project6Thumbnail: React.FC = () => (
  <Project6ThumbnailTemplate
    background="radial-gradient(circle at 50% 45%, #2589FF 0%, #124CE2 56%, #091E6E 100%)"
    mainSrc="project6/imposters/02_shark_main.png"
    magnified={{ r: 1, c: 2, src: 'project6/imposters/02_shark_imp1.png' }}
    hiddenImposters={[
      { r: 0, c: 6, src: 'project6/imposters/02_shark_imp3.png' },
      { r: 2, c: 5, src: 'project6/imposters/02_shark_imp2.png' },
      { r: 3, c: 2, src: 'project6/imposters/02_shark_imp4.png' },
    ]}
  />
);

/** Thumbnail 2 (Emerald Green — Dragon) */
export const Project6Thumbnail2: React.FC = () => (
  <Project6ThumbnailTemplate
    background="radial-gradient(circle at 50% 45%, #22C55E 0%, #15803D 56%, #052E16 100%)"
    mainSrc="project6/imposters/14_dragon_main.png"
    magnified={{ r: 1, c: 5, src: 'project6/imposters/14_dragon_imp2.png' }}
    hiddenImposters={[
      { r: 0, c: 2, src: 'project6/imposters/14_dragon_imp4.png' },
      { r: 2, c: 1, src: 'project6/imposters/14_dragon_imp1.png' },
      { r: 3, c: 6, src: 'project6/imposters/14_dragon_imp3.png' },
    ]}
  />
);

/** Thumbnail 3 (Crimson Red — Crab) */
export const Project6Thumbnail3: React.FC = () => (
  <Project6ThumbnailTemplate
    background="radial-gradient(circle at 50% 45%, #FB3758 0%, #BE123C 56%, #4C0519 100%)"
    mainSrc="project6/imposters/07_crab_main.png"
    magnified={{ r: 1, c: 2, src: 'project6/imposters/07_crab_imp1.png' }}
    hiddenImposters={[
      { r: 0, c: 5, src: 'project6/imposters/07_crab_imp2.png' },
      { r: 2, c: 6, src: 'project6/imposters/07_crab_imp3.png' },
      { r: 3, c: 3, src: 'project6/imposters/07_crab_imp4.png' },
    ]}
  />
);
