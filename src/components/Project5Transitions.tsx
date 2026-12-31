import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { DIFFICULTY_GRIDS, DifficultyLevel, PaletteKey, TIMINGS } from '../types';
import { getVoiceCue } from '../data/voiceover';
import { BrandBackground, WatermarkTextureLayer } from './BrandBackground';

export const P5_FONT = "'Fredoka', 'Baloo 2', 'Arial Rounded MT Bold', sans-serif";
export const P5_CTA_FRAMES = 240; // Default fallback 4.00s @ 60fps
export function getP5CtaFrames(type: Project5CtaType): number {
  if (type === 'subscribe') return 640; // 10.67s — fits P5_CTA_SUB (10.18s / 613f) with zero cutoff
  if (type === 'like') return 405; // 6.75s — fits P5_CTA_LIKE (6.31s / 381f) with zero cutoff
  return P5_CTA_FRAMES;
}

const P5_LEVEL_STYLE: Record<
  DifficultyLevel,
  {
    stageTag: string;
    title: string;
    subTag: string;
    bgGrad: string;
    ribbonGrad: string;
    accent: string;
    glow: string;
    fontSize: number;
    leftIcon: string;
    rightIcon: string;
  }
> = {
  easy: {
    stageTag: '2027 STAGE 01 • WARM UP',
    title: 'EASY',
    subTag: 'SPOT THE ODD 2027 EMOJI!',
    bgGrad: 'radial-gradient(circle at 50% 42%, #059669 0%, #044E3B 54%, #021B15 100%)',
    ribbonGrad: 'linear-gradient(90deg, #10B981 0%, #34D399 50%, #FACC15 100%)',
    accent: '#4DFF88',
    glow: 'rgba(77, 255, 136, 0.85)',
    fontSize: 168,
    leftIcon: 'project5/icons/icon_01_main.png',
    rightIcon: 'project5/icons/icon_02_main.png',
  },
  medium: {
    stageTag: '2027 STAGE 02 • LEVEL UP',
    title: 'MEDIUM',
    subTag: '2026 MEMORIES & 2027 HITS!',
    bgGrad: 'radial-gradient(circle at 50% 42%, #EA580C 0%, #7C2D12 54%, #2B0D03 100%)',
    ribbonGrad: 'linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #FB923C 100%)',
    accent: '#FFD426',
    glow: 'rgba(255, 212, 38, 0.88)',
    fontSize: 146,
    leftIcon: 'project5/icons/icon_13_main.png',
    rightIcon: 'project5/icons/icon_15_main.png',
  },
  hard: {
    stageTag: '2027 STAGE 03 • PRO EYES',
    title: 'HARD',
    subTag: 'ONLY SHARP DETECTIVES PASS!',
    bgGrad: 'radial-gradient(circle at 50% 42%, #DC2626 0%, #7F1D1D 54%, #2B0609 100%)',
    ribbonGrad: 'linear-gradient(90deg, #F43F5E 0%, #FACC15 50%, #FB7185 100%)',
    accent: '#FF5B6E',
    glow: 'rgba(255, 91, 110, 0.88)',
    fontSize: 162,
    leftIcon: 'project5/icons/icon_24_main.png',
    rightIcon: 'project5/icons/icon_27_main.png',
  },
  impossible: {
    stageTag: '2027 FINAL STAGE • LEGEND MODE',
    title: 'IMPOSSIBLE',
    subTag: 'CAN YOU CONQUER ALL 70?',
    bgGrad: 'radial-gradient(circle at 50% 42%, #7C3AED 0%, #312E81 52%, #090A24 100%)',
    ribbonGrad: 'linear-gradient(90deg, #E879F9 0%, #38BDF8 50%, #FFD426 100%)',
    accent: '#F0ABFC',
    glow: 'rgba(240, 171, 252, 0.92)',
    fontSize: 112,
    leftIcon: 'project5/icons/icon_35_main.png',
    rightIcon: 'project5/icons/icon_45_main.png',
  },
};

const FIREWORK_BURSTS = [
  { x: 240, y: 210, delay: 8, color: '#FFD426', size: 150 },
  { x: 1680, y: 230, delay: 20, color: '#38BDF8', size: 165 },
  { x: 300, y: 860, delay: 32, color: '#F472B6', size: 140 },
  { x: 1620, y: 840, delay: 14, color: '#4ADE80', size: 155 },
];

const FireworkStarburst: React.FC<{
  x: number;
  y: number;
  delay: number;
  color: string;
  size: number;
}> = ({ x, y, delay, color, size }) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  if (local < 0 || local > 72) return null;
  const p = interpolate(local, [0, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(local, [0, 10, 50, 72], [0, 1, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rays = 12;
  return (
    <svg
      width={size * 2}
      height={size * 2}
      viewBox="-100 -100 200 200"
      style={{
        position: 'absolute',
        left: x - size,
        top: y - size,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {Array.from({ length: rays }).map((_, i) => {
        const ang = (i * 360) / rays;
        const r1 = 10 + p * 42;
        const r2 = 22 + p * 68;
        return (
          <line
            key={i}
            x1="0"
            y1={-r1}
            x2="0"
            y2={-r2}
            stroke={i % 2 === 0 ? color : '#FFFFFF'}
            strokeWidth={5 - p * 2.5}
            strokeLinecap="round"
            transform={`rotate(${ang})`}
          />
        );
      })}
      <circle cx="0" cy="0" r={4 + p * 18} fill="none" stroke={color} strokeWidth={3 * (1 - p)} />
    </svg>
  );
};

/**
 * Brand-new 2027 New Year Level Transition Card (120 frames = 2.00s @ 60fps).
 */
export const Project5LevelCard: React.FC<{ level: DifficultyLevel }> = ({
  level,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = TIMINGS.levelTransitionFrames;
  const st = P5_LEVEL_STYLE[level];
  const letters = st.title.split('');

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 185, mass: 0.85 },
  });
  const cardScale = interpolate(cardSpring, [0, 1], [0.5, 1]);
  const sweepX = interpolate(frame, [20, 96], [-55, 155], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const exitOpacity = interpolate(frame, [total - 10, total], [1, 0.82], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ringRot = frame * 1.9;
  const pandaBob = Math.sin(frame * 0.25) * 6;

  return (
    <AbsoluteFill
      style={{
        background: st.bgGrad,
        opacity: exitOpacity,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Sequence from={0} durationInFrames={80}>
        <Audio src={staticFile('sfx/level_up.wav')} volume={0.48} />
      </Sequence>

      <WatermarkTextureLayer opacity={0.08} variant="odd_emoji_2027" />

      {/* Rotating Gold 2027 Radial Sunburst */}
      <svg
        width="2000"
        height="2000"
        viewBox="-1000 -1000 2000 2000"
        style={{
          position: 'absolute',
          opacity: 0.12,
          transform: `rotate(${ringRot}deg)`,
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <polygon
            key={i}
            points="0,0 -26,-980 26,-980"
            fill={i % 2 === 0 ? '#FFD426' : '#FFFFFF'}
            transform={`rotate(${i * 20})`}
          />
        ))}
      </svg>

      {/* New Year Fireworks Bursts */}
      {FIREWORK_BURSTS.map((fw, i) => (
        <FireworkStarburst key={i} {...fw} />
      ))}

      {/* Diagonal Gold/Accent Speed Ribbons */}
      <div
        style={{
          position: 'absolute',
          width: 2400,
          height: 22,
          background: st.ribbonGrad,
          top: 120,
          transform: `rotate(-3deg) translateX(${interpolate(frame, [0, total], [-220, 220])}px)`,
          opacity: 0.78,
          boxShadow: `0 0 24px ${st.glow}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 2400,
          height: 22,
          background: st.ribbonGrad,
          bottom: 120,
          transform: `rotate(-3deg) translateX(${interpolate(frame, [0, total], [220, -220])}px)`,
          opacity: 0.78,
          boxShadow: `0 0 24px ${st.glow}`,
        }}
      />

      {/* Side Floating 2027 Icons */}
      <Img
        src={staticFile(st.leftIcon)}
        alt=""
        style={{
          position: 'absolute',
          left: 110,
          top: '50%',
          width: 195,
          height: 195,
          objectFit: 'contain',
          transform: `translateY(calc(-50% + ${Math.sin(frame * 0.14) * 14}px)) scale(${cardScale}) rotate(-10deg)`,
          filter: 'drop-shadow(0 0 18px rgba(255,212,38,0.55)) drop-shadow(0 12px 24px rgba(0,0,0,0.45))',
        }}
      />
      <Img
        src={staticFile(st.rightIcon)}
        alt=""
        style={{
          position: 'absolute',
          right: 110,
          top: '50%',
          width: 195,
          height: 195,
          objectFit: 'contain',
          transform: `translateY(calc(-50% - ${Math.sin(frame * 0.14) * 14}px)) scale(${cardScale}) rotate(10deg)`,
          filter: 'drop-shadow(0 0 18px rgba(255,212,38,0.55)) drop-shadow(0 12px 24px rgba(0,0,0,0.45))',
        }}
      />

      {/* Center 2027 Arcade Shield Card */}
      <div
        style={{
          position: 'relative',
          transform: `scale(${cardScale})`,
          padding: '54px 104px',
          borderRadius: 56,
          background: 'linear-gradient(180deg, rgba(11, 22, 64, 0.96) 0%, rgba(5, 11, 36, 0.98) 100%)',
          border: `10px solid ${st.accent}`,
          boxShadow: `0 0 42px ${st.glow}, 0 0 0 8px #FFD426, 0 24px 60px rgba(0,0,0,0.55)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Specular Light Sweep */}
        <div
          style={{
            position: 'absolute',
            top: -80,
            bottom: -80,
            left: `${sweepX}%`,
            width: 150,
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.34) 50%, transparent 100%)',
            transform: 'skewX(-22deg)',
            pointerEvents: 'none',
          }}
        />

        {/* Peeking 2027 Panda Mascot */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '10px 30px',
            borderRadius: 999,
            background: st.ribbonGrad,
            border: '4px solid #0B1640',
            fontFamily: P5_FONT,
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: 3,
            color: '#09143A',
            marginBottom: 20,
          }}
        >
          <span>{st.stageTag}</span>
        </div>

        {/* Staggered Bouncing Letters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {letters.map((ch, idx) => {
            const lp = spring({
              frame: Math.max(0, frame - (10 + idx * 3)),
              fps,
              config: { damping: 9, stiffness: 220, mass: 0.7 },
            });
            const dropY = interpolate(lp, [0, 1], [-120, 0]);
            const scaleY = interpolate(lp, [0, 0.7, 1], [1.25, 0.92, 1]);
            return (
              <span
                key={idx}
                style={{
                  display: 'inline-block',
                  transform: `translateY(${dropY}px) scaleY(${scaleY})`,
                  fontFamily: P5_FONT,
                  fontWeight: 700,
                  fontSize: st.fontSize,
                  lineHeight: 0.95,
                  letterSpacing: 4,
                  color: '#FFF9D2',
                  WebkitTextStroke: '14px #091338',
                  paintOrder: 'stroke fill',
                  textShadow: `0 10px 0 #091338, 0 0 28px ${st.glow}`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 22,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontFamily: P5_FONT,
            fontWeight: 700,
            fontSize: 34,
            letterSpacing: 3,
            color: '#FFFFFF',
            textShadow: '0 4px 10px rgba(0,0,0,0.45)',
          }}
        >
          <Img
            src={staticFile('project5/ui/timer_panda_2027.png')}
            alt=""
            style={{
              width: 64,
              height: 64,
              objectFit: 'contain',
              transform: `translateY(${pandaBob}px)`,
            }}
          />
          <span>{st.subTag}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Brand-new 2027 New Year Quiz Number Transition (108 frames = 1.80s @ 60fps).
 * Uses the user's custom 2027 Gold & Royal-Blue Blank Medallion Badge (`badge_2027.png`)!
 */
export const Project5QuizTransition: React.FC<{
  quizNumber: number;
  paletteKey: PaletteKey;
  difficulty: DifficultyLevel;
}> = ({ quizNumber, paletteKey, difficulty }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = TIMINGS.quizNumberTransitionFrames;
  const st = P5_LEVEL_STYLE[difficulty];
  const numStr = String(quizNumber).padStart(2, '0');

  const curtainClose = interpolate(frame, [0, 11], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const curtainOpen = interpolate(frame, [15, 32], [0, 115], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const offset = frame < 13 ? curtainClose : curtainOpen;
  const bgVisible = frame >= 10;

  const badgeSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 11, stiffness: 195, mass: 0.8 },
  });
  const exitProgress = interpolate(frame, [82, total], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const badgeScale =
    interpolate(badgeSpring, [0, 1], [0.18, 1.0]) *
    interpolate(exitProgress, [0, 1], [1.0, 2.25]);
  const badgeOpacity =
    interpolate(frame, [11, 18], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * interpolate(exitProgress, [0, 0.85, 1], [1, 0.2, 0]);
  const ringRot = frame * 3.8;
  const waveP = interpolate(frame, [80, total - 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={44}>
        <Audio src={staticFile('sfx/number_shutter.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={14} durationInFrames={45}>
        <Audio src={staticFile('sfx/number_ping.wav')} volume={0.42} />
      </Sequence>

      {bgVisible && (
        <BrandBackground paletteKey={paletteKey} watermarkVariant="odd_emoji_2027" />
      )}

      {/* Gold Shockwave Exit Ring */}
      {frame >= 80 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: 340,
              height: 340,
              borderRadius: '50%',
              border: '16px solid #FFD426',
              boxShadow: '0 0 40px #FFFFFF, inset 0 0 28px #FFD426',
              transform: `scale(${0.65 + waveP * 3.2})`,
              opacity: 1 - waveP,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Center 2027 Blank Medallion Badge + Dynamic Number */}
      {frame >= 11 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            pointerEvents: 'none',
          }}
        >
          <svg
            width="580"
            height="580"
            viewBox="-290 -290 580 580"
            style={{ position: 'absolute', transform: `rotate(${ringRot}deg)` }}
          >
            <circle
              cx="0"
              cy="0"
              r="256"
              fill="none"
              stroke="rgba(255, 212, 38, 0.7)"
              strokeWidth="7"
              strokeDasharray="24 18"
              strokeLinecap="round"
            />
          </svg>

          <div style={{ position: 'relative', width: 410, height: 410 }}>
            <Img
              src={staticFile('project5/ui/badge_2027.png')}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 18px 34px rgba(0,0,0,0.48))',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '56%',
                transform: 'translate(-50%, -50%)',
                fontFamily: P5_FONT,
                fontWeight: 700,
                fontSize: 162,
                lineHeight: 1,
                color: '#FFD426',
                WebkitTextStroke: '10px #060E2B',
                paintOrder: 'stroke fill',
                textShadow: '0 8px 0 #060E2B',
              }}
            >
              {numStr}
            </div>
          </div>

          {/* Difficulty Pill */}
          <div
            style={{
              marginTop: -6,
              padding: '10px 38px',
              borderRadius: 999,
              background: '#09143A',
              border: `5px solid ${st.accent}`,
              boxShadow: `0 0 22px ${st.glow}`,
              fontFamily: P5_FONT,
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: 4,
              color: st.accent,
            }}
          >
            {DIFFICULTY_GRIDS[difficulty].label}
          </div>
        </AbsoluteFill>
      )}

      {/* Royal-Blue & Gold 2027 Shutter Curtains */}
      {frame < 34 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '50.5%',
              height: '100%',
              background: 'linear-gradient(180deg, #0E1F5C 0%, #050B24 100%)',
              borderRight: '10px solid #FFD426',
              transform: `translateX(-${offset}%)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: '50.5%',
              height: '100%',
              background: 'linear-gradient(180deg, #0E1F5C 0%, #050B24 100%)',
              borderLeft: '10px solid #FFD426',
              transform: `translateX(${offset}%)`,
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};

export type Project5CtaType = 'subscribe' | 'like' | 'comment';

/**
 * Custom Animated 2027 CTA Templates (ZERO old subscribe video!):
 * - 'subscribe': Played after EASY Mode finishes
 * - 'like': Played after MEDIUM Mode finishes
 * - 'comment': Played after IMPOSSIBLE Mode before Outro
 */
export const Project5CtaBumper: React.FC<{
  type: Project5CtaType;
  totalQuestions?: number;
  episodeVoicePrefix?: string | null;
}> = ({ type, totalQuestions = 70, episodeVoicePrefix = 'P5_' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = getP5CtaFrames(type);
  const ctaVoiceId =
    episodeVoicePrefix === null
      ? ''
      : type === 'subscribe'
      ? `${episodeVoicePrefix}CTA_SUB`
      : type === 'like'
      ? `${episodeVoicePrefix}CTA_LIKE`
      : '';
  const ctaVoiceCue = ctaVoiceId ? getVoiceCue(ctaVoiceId) : undefined;

  const cardPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 185 },
  });
  const cardScale = interpolate(cardPop, [0, 1], [0.6, 1]);
  const exitFade = interpolate(frame, [totalFrames - 14, totalFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Action trigger at frame 92 (Subscribe/Like click), Bell click at frame 148
  const clicked = frame >= 92;
  const bellClicked = frame >= 148;
  const clickPop = clicked
    ? spring({
        frame: frame - 92,
        fps,
        config: { damping: 8, stiffness: 260 },
      })
    : 1;
  const btnScale =
    frame >= 82 && frame < 92
      ? interpolate(frame, [82, 92], [1, 0.86])
      : clicked
      ? interpolate(clickPop, [0, 1], [0.86, 1.06])
      : 1 + Math.sin(frame * 0.14) * 0.035;

  const pandaBob = Math.sin(frame * 0.2) * 8;
  const bellSwing = bellClicked
    ? Math.sin((frame - 148) * 0.72) * Math.max(0, 1 - (frame - 148) / 80) * 28
    : 0;

  // Animated Hand Cursor gliding: starts bottom-right -> clicks SUBSCRIBE at f92 -> glides to BELL & clicks at f148
  const handX =
    frame < 88
      ? interpolate(frame, [30, 88], [320, -68], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
      : frame < 144
      ? interpolate(frame, [104, 144], [-68, 224], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
      : 224;
  const handY =
    frame < 88
      ? interpolate(frame, [30, 88], [180, 42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
      : 42;
  const handOpacity = interpolate(frame, [28, 38, totalFrames - 28, totalFrames - 12], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const handPress =
    (frame >= 86 && frame <= 98) || (frame >= 142 && frame <= 154) ? 0.84 : 1;

  // Confetti burst when clicked
  const confetti = Array.from({ length: 24 }).map((_, i) => {
    const ang = (i / 24) * Math.PI * 2;
    const dist = clicked ? interpolate(frame - 92, [0, 75], [0, 320 + (i % 4) * 70], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }) : 0;
    const fade = clicked ? interpolate(frame - 92, [0, 45, 80], [1, 0.9, 0], { extrapolateRight: 'clamp' }) : 0;
    return {
      x: Math.cos(ang) * dist,
      y: Math.sin(ang) * dist + (clicked ? Math.pow((frame - 92) * 0.18, 2) * 0.35 : 0),
      color: ['#FFD426', '#38BDF8', '#FF4F7A', '#4ADE80', '#FFFFFF'][i % 5],
      fade,
    };
  });

  const cfg =
    type === 'subscribe'
      ? {
          bg: 'radial-gradient(circle at 50% 45%, #1D4ED8 0%, #0E1F5C 55%, #050B24 100%)',
          topPill: '🎉 YOU BEAT EASY MODE! 🎉',
          headline: 'HIT SUBSCRIBE',
          sub: 'IF YOU GOT EVERY EASY ONE RIGHT!',
          accent: '#FFD426',
          pillColor: '#10B981',
        }
      : type === 'like'
      ? {
          bg: 'radial-gradient(circle at 50% 45%, #0369A1 0%, #1E3A8A 55%, #090D2B 100%)',
          topPill: '🔥 MEDIUM MODE CONQUERED! 🔥',
          headline: 'SMASH LIKE',
          sub: 'IF YOUR EYES ARE STILL SHARP!',
          accent: '#38BDF8',
          pillColor: '#F59E0B',
        }
      : {
          bg: 'radial-gradient(circle at 50% 45%, #6D28D9 0%, #312E81 55%, #090A24 100%)',
          topPill: '🏆 ALL 70 QUIZZES COMPLETE! 🏆',
          headline: 'COMMENT YOUR SCORE',
          sub: `HOW MANY OUT OF ${totalQuestions} DID YOU NAIL?`,
          accent: '#FACC15',
          pillColor: '#EC4899',
        };

  const sampleText = `I beat ___ / ${totalQuestions} in 2027!`;
  const typed = Math.floor(
    interpolate(frame, [45, 135], [0, sampleText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        background: cfg.bg,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        opacity: exitFade,
      }}
    >
      <Sequence from={6} durationInFrames={40}>
        <Audio src={staticFile('sfx/outro_comment_pop.wav')} volume={0.36} />
      </Sequence>
      {ctaVoiceCue && (
        <Sequence from={8} durationInFrames={ctaVoiceCue.durationFrames}>
          <Audio src={staticFile(ctaVoiceCue.file)} volume={1} />
        </Sequence>
      )}
      {type === 'subscribe' && (
        <>
          <Sequence from={92} durationInFrames={32}>
            <Audio src={staticFile('sfx/p5_mouse_click.mp3')} volume={1.0} />
          </Sequence>
          <Sequence from={92} durationInFrames={24}>
            <Audio src={staticFile('sfx/pop.wav')} volume={0.62} />
          </Sequence>
          <Sequence from={148} durationInFrames={32}>
            <Audio src={staticFile('sfx/p5_mouse_click.mp3')} volume={1.0} />
          </Sequence>
          <Sequence from={148} durationInFrames={80}>
            <Audio src={staticFile('sfx/p5_bell_ring.mp3')} volume={0.95} />
          </Sequence>
        </>
      )}
      {type === 'like' && (
        <>
          <Sequence from={92} durationInFrames={32}>
            <Audio src={staticFile('sfx/p5_mouse_click.mp3')} volume={1.0} />
          </Sequence>
          <Sequence from={92} durationInFrames={24}>
            <Audio src={staticFile('sfx/pop.wav')} volume={0.62} />
          </Sequence>
          <Sequence from={94} durationInFrames={45}>
            <Audio src={staticFile('sfx/bell.wav')} volume={0.48} />
          </Sequence>
        </>
      )}
      {type !== 'comment' && (
        <Sequence from={96} durationInFrames={45}>
          <Audio src={staticFile('sfx/coin.wav')} volume={0.38} />
        </Sequence>
      )}

      <WatermarkTextureLayer opacity={0.075} variant="odd_emoji_2027" />

      {/* Center Stage Card */}
      <div
        style={{
          position: 'relative',
          transform: `scale(${cardScale})`,
          width: 1360,
          padding: '54px 72px 62px',
          borderRadius: 56,
          background: 'linear-gradient(180deg, rgba(10, 20, 58, 0.96) 0%, rgba(5, 10, 32, 0.98) 100%)',
          border: `9px solid ${cfg.accent}`,
          boxShadow: `0 0 48px ${cfg.accent}88, 0 26px 70px rgba(0,0,0,0.58)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Top Milestone Pill */}
        <div
          style={{
            padding: '12px 38px',
            borderRadius: 999,
            background: cfg.pillColor,
            border: '4px solid #FFFFFF',
            fontFamily: P5_FONT,
            fontWeight: 700,
            fontSize: 32,
            letterSpacing: 2.5,
            color: '#FFFFFF',
            boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
            marginBottom: 26,
          }}
        >
          {cfg.topPill}
        </div>

        {/* Row: Peeking Panda + Headline */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            marginBottom: 14,
          }}
        >
          <Img
            src={staticFile('project5/ui/timer_panda_2027.png')}
            alt=""
            style={{
              width: 136,
              height: 136,
              objectFit: 'contain',
              transform: `translateY(${pandaBob}px) rotate(-6deg)`,
              filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.45))',
            }}
          />
          <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontFamily: P5_FONT,
                  fontWeight: 700,
                  fontSize: type === 'comment' ? 92 : 112,
                  lineHeight: 1,
                  color: '#FFD426',
                  WebkitTextStroke: '9px #071033',
                  paintOrder: 'stroke fill',
                  textShadow: '0 8px 0 #071033',
                }}
              >
                {cfg.headline}
              </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: P5_FONT,
                fontWeight: 700,
                fontSize: 36,
                letterSpacing: 1.5,
                color: '#E0F2FE',
              }}
            >
              {cfg.sub}
            </div>
          </div>
        </div>

        {/* Interactive Animated Button / Comment Box */}
        <div
          style={{
            position: 'relative',
            marginTop: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Confetti Burst */}
          {confetti.map((c, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 18,
                height: 18,
                borderRadius: i % 2 === 0 ? '50%' : 4,
                background: c.color,
                transform: `translate(${c.x}px, ${c.y}px) rotate(${frame * 6 + i * 25}deg)`,
                opacity: c.fade,
                pointerEvents: 'none',
              }}
            />
          ))}

          {type === 'subscribe' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                transform: `scale(${btnScale})`,
              }}
            >
              <div
                style={{
                  padding: '26px 76px',
                  borderRadius: 999,
                  background: clicked
                    ? 'linear-gradient(180deg, #475569 0%, #1E293B 100%)'
                    : 'linear-gradient(180deg, #FF3B5C 0%, #DC2626 55%, #991B1B 100%)',
                  border: '7px solid #FFFFFF',
                  boxShadow: clicked
                    ? '0 10px 28px rgba(0,0,0,0.45)'
                    : '0 0 36px rgba(239,68,68,0.85), 0 12px 0 #7F1D1D',
                  fontFamily: P5_FONT,
                  fontWeight: 700,
                  fontSize: 56,
                  letterSpacing: 3,
                  color: '#FFFFFF',
                }}
              >
                {clicked ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
              </div>
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: '50%',
                  background: 'linear-gradient(180deg, #FFE45E 0%, #F59E0B 100%)',
                  border: '6px solid #FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${bellSwing}deg)`,
                  boxShadow: '0 0 28px rgba(255,212,38,0.75)',
                }}
              >
                <svg width="62" height="62" viewBox="0 0 24 24" fill="#09143A">
                  <path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm6.36-6V11c0-3.07-1.64-5.64-4.5-6.32V4a1.86 1.86 0 1 0-3.72 0v.68C7.28 5.36 5.64 7.92 5.64 11v5L4 17.64V19h16v-1.36L18.36 16z" />
                </svg>
              </div>
              {/* Animated Clicking Hand Cursor */}
              <svg
                width="108"
                height="108"
                viewBox="0 0 64 64"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(${handX}px, ${handY}px) scale(${handPress}) rotate(-18deg)`,
                  opacity: handOpacity,
                  filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.5))',
                  pointerEvents: 'none',
                  zIndex: 40,
                }}
              >
                <path
                  d="M24 8c-2.8 0-5 2.2-5 5v20l-5.5-5.5a5 5 0 0 0-7.1 7.1l14.6 15.9A12 12 0 0 0 29.8 55H40a12 12 0 0 0 12-12V28a4.5 4.5 0 0 0-9 0v-2a4.5 4.5 0 0 0-9 0v-1a4.5 4.5 0 0 0-5-4.4V13c0-2.8-2.2-5-5-5z"
                  fill="#FFFFFF"
                  stroke="#081238"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {type === 'like' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 26,
                padding: '24px 86px',
                borderRadius: 999,
                transform: `scale(${btnScale})`,
                background: clicked
                  ? 'linear-gradient(180deg, #FFD426 0%, #F59E0B 100%)'
                  : 'linear-gradient(180deg, #38BDF8 0%, #0284C7 60%, #0369A1 100%)',
                border: '7px solid #FFFFFF',
                boxShadow: clicked
                  ? '0 0 42px rgba(255,212,38,0.9), 0 12px 0 #B45309'
                  : '0 0 34px rgba(56,189,248,0.85), 0 12px 0 #0C4A6E',
                fontFamily: P5_FONT,
                fontWeight: 700,
                fontSize: 64,
                letterSpacing: 4,
                color: clicked ? '#09143A' : '#FFFFFF',
              }}
            >
              <svg width="68" height="68" viewBox="0 0 24 24" fill={clicked ? '#09143A' : '#FFFFFF'}>
                <path d="M2 21h4V9H2v12zM22 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 6.59 7.59C6.22 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
              </svg>
              <span>LIKE</span>
            </div>
          )}

          {type === 'comment' && (
            <div
              style={{
                width: 960,
                padding: '28px 44px',
                borderRadius: 34,
                background: '#FFFFFF',
                border: '7px solid #FFD426',
                boxShadow: '0 14px 34px rgba(0,0,0,0.42)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <span
                style={{
                  fontFamily: P5_FONT,
                  fontWeight: 700,
                  fontSize: 44,
                  color: '#0F172A',
                }}
              >
                {sampleText.slice(0, typed)}
                <span style={{ opacity: Math.floor(frame / 14) % 2 === 0 ? 1 : 0 }}>|</span>
              </span>
              <div
                style={{
                  padding: '12px 32px',
                  borderRadius: 999,
                  background: 'linear-gradient(180deg, #2563EB 0%, #1D4ED8 100%)',
                  fontFamily: P5_FONT,
                  fontWeight: 700,
                  fontSize: 30,
                  color: '#FFFFFF',
                  whiteSpace: 'nowrap',
                }}
              >
                POST
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
