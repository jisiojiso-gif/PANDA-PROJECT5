import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { DIFFICULTY_GRIDS } from '../types';
import { WatermarkTextureLayer } from './BrandBackground';
import { renderProject4HeaderWord } from './QuizChrome';

interface Project4ThumbnailTemplateProps {
  background: string;
  mainSrc: string;
  oddSrc: string;
  oddRow: number;
  oddCol: number;
  oddScale?: number;
  oddFlipX?: boolean;
}

const Project4ThumbnailTemplate: React.FC<Project4ThumbnailTemplateProps> = ({
  background,
  mainSrc,
  oddSrc,
  oddRow,
  oddCol,
  oddScale = 1.06,
  oddFlipX = false,
}) => {
  const { rows, cols } = DIFFICULTY_GRIDS.easy; // 5 rows x 12 cols = 60 emojis

  return (
    <AbsoluteFill
      style={{
        background,
        overflow: 'hidden',
      }}
    >
      {/* Subtle brand watermark texture scaled cleanly for 1280x720 */}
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
        <WatermarkTextureLayer opacity={0.055} />
      </div>

      {/* Top Headline (Project 4 Fredoka style) */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 28,
          right: 28,
          height: 114,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
          zIndex: 20,
        }}
      >
        {renderProject4HeaderWord('FIND THE', 'ice', 86)}
        {renderProject4HeaderWord('ODD EMOJI', 'gold', 90)}
      </div>

      {/* Main White Rounded Puzzle Card (12x5 Easy Grid) */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 34,
          right: 34,
          bottom: 28,
          backgroundColor: '#FFFFFF',
          borderRadius: 28,
          border: '6px solid #DCE4F8',
          boxShadow: '0 14px 36px rgba(4, 10, 44, 0.48)',
          padding: '12px 16px',
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gap: '4px 6px',
          alignItems: 'center',
          justifyItems: 'center',
          zIndex: 5,
        }}
      >
        {Array.from({ length: rows * cols }).map((_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const isOdd = r === oddRow && c === oddCol;
          const src = isOdd ? oddSrc : mainSrc;

          return (
            <div
              key={`${r}-${c}`}
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'visible',
              }}
            >
              <Img
                src={staticFile(src)}
                style={{
                  width: '96%',
                  height: '96%',
                  objectFit: 'contain',
                  transform: isOdd
                    ? `${oddFlipX ? 'scaleX(-1) ' : ''}scale(${oddScale})`
                    : undefined,
                  filter: isOdd
                    ? 'drop-shadow(0 4px 6px rgba(15, 23, 42, 0.20))'
                    : 'drop-shadow(0 2px 3px rgba(15, 23, 42, 0.08))',
                }}
              />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Thumbnail 1 (Quiz #15 — Jack-o-Lantern):
 * Center-placed Electric Blue Pumpkin (green leaf + yellow glow preserved), 12x5 Easy grid.
 */
export const Project4Thumbnail: React.FC = () => (
  <Project4ThumbnailTemplate
    background="radial-gradient(circle at 50% 44%, #2B88FF 0%, #1954F2 54%, #0C2896 100%)"
    mainSrc="project4/icons/icon_13_main.png"
    oddSrc="project4/thumbnails/thumb_15_pumpkin_odd.png"
    oddRow={2}
    oddCol={5}
    oddScale={1.08}
  />
);

/**
 * Thumbnail 2 (Quiz #17 — Apple):
 * Recolored Fresh Green Apples + Vivid Purple Odd Apple with enlarged green worm, 12x5 Easy grid.
 */
export const Project4Thumbnail2: React.FC = () => (
  <Project4ThumbnailTemplate
    background="radial-gradient(circle at 50% 45%, #FB3758 0%, #BE123C 56%, #4C0519 100%)"
    mainSrc="project4/thumbnails/thumb_17_apple_main.png"
    oddSrc="project4/thumbnails/thumb_17_apple_odd.png"
    oddRow={2}
    oddCol={6}
    oddScale={1.1}
  />
);

/**
 * Thumbnail 3 (Quiz #59 — High-Top Sneakers):
 * Red Sneakers + Electric Blue Odd Sneaker, 12x5 Easy grid.
 */
export const Project4Thumbnail3: React.FC = () => (
  <Project4ThumbnailTemplate
    background="radial-gradient(circle at 50% 45%, #22C55E 0%, #15803D 56%, #052E16 100%)"
    mainSrc="project4/icons/icon_55_main.png"
    oddSrc="project4/thumbnails/thumb_59_shoe_odd.png"
    oddRow={2}
    oddCol={5}
    oddScale={1.08}
    oddFlipX
  />
);
