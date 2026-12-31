import React from 'react';
import '@fontsource/titan-one/latin-400.css';
import '@fontsource/fredoka/latin-700.css';
import '@fontsource/luckiest-guy/latin-400.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/lilita-one/latin-400.css';
import '@fontsource/bungee/latin-400.css';
import '@fontsource/nunito/latin-900.css';
import { Composition, Folder, Still } from 'remotion';
import {
  EPISODE_1_2_3_USED_BGM_IDS,
  EPISODE_1_AND_2_USED_BGM_IDS,
  EPISODE_1_USED_BGM_IDS,
  PROJECT4_UNUSED_BGM_IDS,
  PROJECT5_FRESH_BGM_IDS,
  PROJECT6_NEW_BGM_IDS,
} from './audio/bgmRotation';
import {
  PROJECT5_BONUS_QUIZZES_27,
  PROJECT5_EASY_QUIZZES,
  PROJECT5_HARD_QUIZZES,
  PROJECT5_IMPOSSIBLE_QUIZZES,
  PROJECT5_MEDIUM_QUIZZES,
  PROJECT5_QUIZZES_70,
} from './data/project5Quizzes70';
import {
  getP5CtaFrames,
  P5_CTA_FRAMES,
  Project5CtaBumper,
  Project5LevelCard,
} from './components/Project5Transitions';
import {
  PROJECT4_BONUS_QUIZZES_18,
  PROJECT4_EASY_QUIZZES,
  PROJECT4_HARD_QUIZZES,
  PROJECT4_IMPOSSIBLE_QUIZZES,
  PROJECT4_MEDIUM_QUIZZES,
  PROJECT4_QUIZZES_60,
} from './data/project4Quizzes60';
import {
  Project6Thumbnail,
  Project6Thumbnail2,
  Project6Thumbnail3,
} from './components/Project6Thumbnail';
import { BonusQuizScene } from './components/bonus/BonusQuizScene';
import {
  GTW_INTRO_FRAMES,
  P5_INTRO_FRAMES,
  P6_INTRO_FRAMES,
  PandaPopIntro,
  PandaPopIntroProps,
  PandaPopSubscribeClip,
  PandaPopSubscribeClipProps,
} from './components/IntroVideo';
import {
  PROJECT6_BONUS_QUIZZES_17,
  PROJECT6_EASY_QUIZZES,
  PROJECT6_HARD_QUIZZES,
  PROJECT6_IMPOSSIBLE_QUIZZES,
  PROJECT6_MEDIUM_QUIZZES,
  PROJECT6_QUIZZES_60,
} from './data/project6Quizzes60';
import {
  GTW_OUTRO_FRAMES,
  PandaPopOutro,
  PandaPopOutroProps,
} from './components/OutroVideo';
import {
  GTW_EP1_BONUS_QUIZZES,
  GTW_EP1_EASY_QUIZZES,
  GTW_EP1_HARD_QUIZZES,
  GTW_EP1_IMPOSSIBLE_QUIZZES,
  GTW_EP1_MEDIUM_QUIZZES,
  GTW_EP1_QUIZZES_60,
} from './data/gtwEp1Quizzes60';
import {
  GtwEp1Thumbnail1,
  GtwEp1Thumbnail2,
  GtwEp1Thumbnail3,
} from './components/GtwThumbnails';
import {
  Project3Thumbnail1,
  Project3Thumbnail2,
  Project3Thumbnail3,
} from './components/Project3Thumbnails';
import {
  PandaPopThumbnail,
  PandaPopThumbnailProps,
} from './components/Thumbnail';
import {
  Project4Thumbnail,
  Project4Thumbnail2,
  Project4Thumbnail3,
} from './components/Project4Thumbnail';
import {
  calculateEpisodeFrames,
  PandaPopVideo,
  PandaPopVideoProps,
} from './compositions/PandaPopVideo';
import {
  PROJECT2_EASY_QUIZZES,
  PROJECT2_HARD_QUIZZES,
  PROJECT2_IMPOSSIBLE_QUIZZES,
  PROJECT2_MEDIUM_QUIZZES,
  PROJECT2_QUIZZES_60,
} from './data/project2Quizzes60';
import {
  PROJECT3_BONUS_QUIZZES_BY_ID,
  PROJECT3_EASY_QUIZZES,
  PROJECT3_HARD_QUIZZES,
  PROJECT3_IMPOSSIBLE_QUIZZES,
  PROJECT3_MEDIUM_QUIZZES,
  PROJECT3_QUIZZES_60,
} from './data/project3Quizzes60';
import { QUIZZES_60 as EP1_QUIZZES_60 } from './data/quizzes60';
import {
  BONUS_SAMPLE_QUIZZES,
  ZOOM_IN_MYSTERY_SAMPLE_QUIZ,
} from './data/bonusSampleQuizzes';
import { SHORTS_CATALOG } from './shorts/shortsCatalog';
import {
  ShortsEpisodeProps,
  ShortsOddOneOutTemplate,
  TEMPLATE_SHORTS_FPS,
  TEMPLATE_SHORTS_HEIGHT,
  TEMPLATE_SHORTS_WIDTH,
  TEMPLATE_TOTAL_FRAMES,
} from './shorts/ShortsOddOneOutTemplate';
import {
  ANIMAL_SHORTS_FPS,
  ANIMAL_SHORTS_HEIGHT,
  ANIMAL_SHORTS_TOTAL_FRAMES,
  ANIMAL_SHORTS_WIDTH,
  PandaPopShortsOddAnimal,
} from './shorts/PandaPopShortsOddAnimal';
import {
  PandaPopShortsOddEmoji,
  SHORTS_FPS,
  SHORTS_HEIGHT,
  SHORTS_TOTAL_FRAMES,
  SHORTS_WIDTH,
} from './shorts/PandaPopShortsOddEmoji';
import {
  BonusQuizItem,
  FPS,
  getQuizTiming,
  HEIGHT,
  TIMINGS,
  WIDTH,
} from './types';

// Project 5 — Find the Odd Emoji: 2027 New Year & 2026 USA Memories (15s Intro + 70 Quizzes + 3 CTAs + 14s Outro)
const P5_CTA_MAP = {
  easy: 'subscribe',
  medium: 'like',
} as const;
const P5_OUTRO_FRAMES = 1440; // 24.00s extended YouTube End Screen Outro @ 60fps (fits P5_OUTRO_01 23.06s)

const P5_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  PROJECT5_QUIZZES_70,
  true,
  true,
  true,
  P5_INTRO_FRAMES,
  P5_OUTRO_FRAMES,
  P5_CTA_MAP
);
const P5_EASY_DURATION = calculateEpisodeFrames(
  PROJECT5_EASY_QUIZZES,
  true,
  false,
  false,
  undefined,
  undefined,
  { easy: 'subscribe' }
);
const P5_MEDIUM_DURATION = calculateEpisodeFrames(
  PROJECT5_MEDIUM_QUIZZES,
  true,
  false,
  false,
  undefined,
  undefined,
  { medium: 'like' }
);
const P5_HARD_DURATION = calculateEpisodeFrames(PROJECT5_HARD_QUIZZES, true);
const P5_IMPOSSIBLE_DURATION = calculateEpisodeFrames(
  PROJECT5_IMPOSSIBLE_QUIZZES,
  true
);

// Project 4 — Find the Odd Emoji (20s Intro + 60 Quizzes @ 13s timer + 15s YouTube End Screen Outro)
const P4_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  PROJECT4_QUIZZES_60,
  true,
  true,
  true,
  P6_INTRO_FRAMES,
  GTW_OUTRO_FRAMES
);
const P4_60_DURATION = calculateEpisodeFrames(
  PROJECT4_QUIZZES_60,
  true,
  false,
  false
);
const P4_EASY_DURATION = calculateEpisodeFrames(PROJECT4_EASY_QUIZZES, true);
const P4_MEDIUM_DURATION = calculateEpisodeFrames(PROJECT4_MEDIUM_QUIZZES, true);
const P4_HARD_DURATION = calculateEpisodeFrames(PROJECT4_HARD_QUIZZES, true);
const P4_IMPOSSIBLE_DURATION = calculateEpisodeFrames(
  PROJECT4_IMPOSSIBLE_QUIZZES,
  true
);

// Project 6 — Spot the Imposter (20s Intro + 60 Quizzes @ 12s timer + 15s YouTube End Screen Outro)
const P6_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  PROJECT6_QUIZZES_60,
  true,
  true,
  true,
  P6_INTRO_FRAMES,
  GTW_OUTRO_FRAMES
);
const P6_60_DURATION = calculateEpisodeFrames(
  PROJECT6_QUIZZES_60,
  true,
  false,
  false
);
const P6_EASY_DURATION = calculateEpisodeFrames(PROJECT6_EASY_QUIZZES, true);
const P6_MEDIUM_DURATION = calculateEpisodeFrames(PROJECT6_MEDIUM_QUIZZES, true);
const P6_HARD_DURATION = calculateEpisodeFrames(PROJECT6_HARD_QUIZZES, true);
const P6_IMPOSSIBLE_DURATION = calculateEpisodeFrames(
  PROJECT6_IMPOSSIBLE_QUIZZES,
  true
);

// Guess the Word — Episode 1 (21s Intro + 60 Quizzes @ 10s timer + 15s YouTube End Screen Outro)
const GTW1_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  GTW_EP1_QUIZZES_60,
  true,
  true,
  true,
  GTW_INTRO_FRAMES,
  GTW_OUTRO_FRAMES
);
const GTW1_60_DURATION = calculateEpisodeFrames(
  GTW_EP1_QUIZZES_60,
  true,
  false,
  false
);
const GTW1_EASY_DURATION = calculateEpisodeFrames(GTW_EP1_EASY_QUIZZES, true);
const GTW1_MEDIUM_DURATION = calculateEpisodeFrames(GTW_EP1_MEDIUM_QUIZZES, true);
const GTW1_HARD_DURATION = calculateEpisodeFrames(GTW_EP1_HARD_QUIZZES, true);
const GTW1_IMPOSSIBLE_DURATION = calculateEpisodeFrames(
  GTW_EP1_IMPOSSIBLE_QUIZZES,
  true
);

// Project 3 (Superhero Edition) — Complete Episode: 29s Intro + 60 Quizzes + 14s Outro
const P3_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  PROJECT3_QUIZZES_60,
  true,
  true,
  true
);
const P3_FULL_60_DURATION = calculateEpisodeFrames(
  PROJECT3_QUIZZES_60,
  true,
  false,
  false
);
const P3_EASY_DURATION = calculateEpisodeFrames(PROJECT3_EASY_QUIZZES, true);
const P3_MEDIUM_DURATION = calculateEpisodeFrames(PROJECT3_MEDIUM_QUIZZES, true);
const P3_HARD_DURATION = calculateEpisodeFrames(PROJECT3_HARD_QUIZZES, true);
const P3_IMPOSSIBLE_DURATION = calculateEpisodeFrames(
  PROJECT3_IMPOSSIBLE_QUIZZES,
  true
);

const P3_BONUS_SAMPLE_4: BonusQuizItem[] = [
  PROJECT3_BONUS_QUIZZES_BY_ID[4], // Shuffle Door
  PROJECT3_BONUS_QUIZZES_BY_ID[8], // Correct Shadow
  PROJECT3_BONUS_QUIZZES_BY_ID[12], // Emoji Math
  PROJECT3_BONUS_QUIZZES_BY_ID[16], // Find Correct Pieces
];
const P3_BONUS_SHOWCASE_DURATION = calculateEpisodeFrames(
  P3_BONUS_SAMPLE_4,
  false
);

// Project 2 (Food Edition) — Preserved in Archive Folder
const P2_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  PROJECT2_QUIZZES_60,
  true,
  true,
  true
);
const P2_FULL_60_DURATION = calculateEpisodeFrames(
  PROJECT2_QUIZZES_60,
  true,
  false,
  false
);

// Episode 1 (Animals Edition) — Preserved in Archive Folder
const EP1_FULL_EPISODE_DURATION = calculateEpisodeFrames(
  EP1_QUIZZES_60,
  true,
  true,
  true
);
const EP1_60_DURATION = calculateEpisodeFrames(EP1_QUIZZES_60, true);

const BONUS_TYPE_LABELS: Record<BonusQuizItem['bonusType'], string> = {
  correct_shadow: 'CorrectShadow',
  shuffle_box: 'ShuffleBox',
  shuffle_door: 'ShuffleDoor',
  emoji_math: 'EmojiMath',
  puzzle_pieces: 'PuzzlePieces',
  spot_differences: 'SpotDifferences',
  spot_imposter: 'SpotImposter',
  mystery_box: 'MysteryBox',
  memory_check: 'MemoryCheck',
  zoom_in_mystery: 'ZoomInMystery',
};

const ALL_15_P3_BONUS_QUIZZES: BonusQuizItem[] = Object.keys(
  PROJECT3_BONUS_QUIZZES_BY_ID
)
  .map((k) => Number(k))
  .sort((a, b) => a - b)
  .map((id) => PROJECT3_BONUS_QUIZZES_BY_ID[id]);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Project5-OddEmoji-2027">
        <Composition<any, PandaPopVideoProps>
          id="Project5-FullEpisode-2027"
          component={PandaPopVideo}
          durationInFrames={P5_FULL_EPISODE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT5_QUIZZES_70,
            showLevelTransitions: true,
            includeIntro: true,
            includeOutro: true,
            enableBackgroundMusic: true,
            musicSeed: 20270101,
            includeOnlyTrackIds: PROJECT5_FRESH_BGM_IDS,
            introTheme: 'odd_emoji_2027',
            introSecondsPerQuiz: 10,
            episodeVoicePrefix: 'P5_',
            introFramesOverride: P5_INTRO_FRAMES,
            outroFramesOverride: P5_OUTRO_FRAMES,
            outroVariant: 'gtw_endscreen',
            ctaBumpersAfterTier: P5_CTA_MAP,
            use2027Transitions: false,
          }}
        />
        <Composition<any, PandaPopIntroProps>
          id="Project5-Intro-2027"
          component={PandaPopIntro}
          durationInFrames={P5_INTRO_FRAMES}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            totalQuestions: 70,
            secondsPerQuiz: 10,
            theme: 'odd_emoji_2027',
            episodeVoicePrefix: 'P5_',
            enableStandaloneMusic: true,
            musicSeed: 20270101,
          }}
        />
        <Composition<any, PandaPopOutroProps>
          id="Project5-Outro-2027"
          component={PandaPopOutro}
          durationInFrames={P5_OUTRO_FRAMES}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            totalQuestions: 70,
            episodeVoicePrefix: 'P5_',
            includeOnlyTrackIds: PROJECT5_FRESH_BGM_IDS,
            enableStandaloneMusic: true,
            musicSeed: 20270101,
            watermarkVariant: 'odd_emoji_2027',
            outroVariant: 'gtw_endscreen',
          }}
        />
        <Folder name="CTAs-2027">
          <Composition
            id="Project5-CTA-Subscribe"
            component={() => <Project5CtaBumper type="subscribe" totalQuestions={70} episodeVoicePrefix="P5_" />}
            durationInFrames={getP5CtaFrames('subscribe')}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
          />
          <Composition
            id="Project5-CTA-Like"
            component={() => <Project5CtaBumper type="like" totalQuestions={70} episodeVoicePrefix="P5_" />}
            durationInFrames={getP5CtaFrames('like')}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
          />
          <Composition
            id="Project5-CTA-Comment"
            component={() => <Project5CtaBumper type="comment" totalQuestions={70} />}
            durationInFrames={P5_CTA_FRAMES}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
          />
        </Folder>
        <Folder name="Level-Transitions-2027">
          {(['easy', 'medium', 'hard', 'impossible'] as const).map((lvl) => (
            <Composition
              key={lvl}
              id={`Project5-Level-${lvl[0].toUpperCase()}${lvl.slice(1)}`}
              component={() => <Project5LevelCard level={lvl} />}
              durationInFrames={120}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
            />
          ))}
        </Folder>
        <Folder name="Difficulty-Tiers-2027">
          <Composition<any, PandaPopVideoProps>
            id="Project5-Tier1-Easy"
            component={PandaPopVideo}
            durationInFrames={P5_EASY_DURATION}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{
              quizzes: PROJECT5_EASY_QUIZZES,
              showLevelTransitions: true,
              enableBackgroundMusic: true,
              musicSeed: 20270101,
              includeOnlyTrackIds: PROJECT5_FRESH_BGM_IDS,
              introTheme: 'odd_emoji_2027',
              episodeVoicePrefix: 'P5_',
              ctaBumpersAfterTier: { easy: 'subscribe' },
              use2027Transitions: false,
            }}
          />
          <Composition<any, PandaPopVideoProps>
            id="Project5-Tier2-Medium"
            component={PandaPopVideo}
            durationInFrames={P5_MEDIUM_DURATION}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{
              quizzes: PROJECT5_MEDIUM_QUIZZES,
              showLevelTransitions: true,
              enableBackgroundMusic: true,
              musicSeed: 20270101,
              includeOnlyTrackIds: PROJECT5_FRESH_BGM_IDS,
              introTheme: 'odd_emoji_2027',
              episodeVoicePrefix: 'P5_',
              ctaBumpersAfterTier: { medium: 'like' },
              use2027Transitions: false,
            }}
          />
          <Composition<any, PandaPopVideoProps>
            id="Project5-Tier3-Hard"
            component={PandaPopVideo}
            durationInFrames={P5_HARD_DURATION}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{
              quizzes: PROJECT5_HARD_QUIZZES,
              showLevelTransitions: true,
              enableBackgroundMusic: true,
              musicSeed: 20270101,
              includeOnlyTrackIds: PROJECT5_FRESH_BGM_IDS,
              introTheme: 'odd_emoji_2027',
              episodeVoicePrefix: 'P5_',
              use2027Transitions: false,
            }}
          />
          <Composition<any, PandaPopVideoProps>
            id="Project5-Tier4-Impossible"
            component={PandaPopVideo}
            durationInFrames={P5_IMPOSSIBLE_DURATION}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{
              quizzes: PROJECT5_IMPOSSIBLE_QUIZZES,
              showLevelTransitions: true,
              enableBackgroundMusic: true,
              musicSeed: 20270101,
              includeOnlyTrackIds: PROJECT5_FRESH_BGM_IDS,
              introTheme: 'odd_emoji_2027',
              episodeVoicePrefix: 'P5_',
              use2027Transitions: false,
            }}
          />
        </Folder>
        <Folder name="Bonus-Quizzes-All-27">
          {PROJECT5_BONUS_QUIZZES_27.map((bq) => (
            <Composition
              key={`p5-b-${bq.id}`}
              id={`P5-Q${String(bq.id).padStart(2, '0')}-${BONUS_TYPE_LABELS[bq.bonusType]}`}
              component={() => <BonusQuizScene quiz={bq} enableStandaloneMusic={false} />}
              durationInFrames={getQuizTiming(bq).totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
            />
          ))}
        </Folder>
      </Folder>
      <Folder name="YouTube-Shorts">
        <Composition
          id="PandaPopShorts-OddEmoji"
          component={PandaPopShortsOddEmoji}
          durationInFrames={SHORTS_TOTAL_FRAMES}
          fps={SHORTS_FPS}
          width={SHORTS_WIDTH}
          height={SHORTS_HEIGHT}
        />
        <Composition
          id="PandaPopShorts-OddAnimal"
          component={PandaPopShortsOddAnimal}
          durationInFrames={ANIMAL_SHORTS_TOTAL_FRAMES}
          fps={ANIMAL_SHORTS_FPS}
          width={ANIMAL_SHORTS_WIDTH}
          height={ANIMAL_SHORTS_HEIGHT}
        />
        {SHORTS_CATALOG.map((entry) => (
          <Composition<any, ShortsEpisodeProps>
            key={entry.slug}
            id={entry.compositionId}
            component={ShortsOddOneOutTemplate}
            durationInFrames={TEMPLATE_TOTAL_FRAMES}
            fps={TEMPLATE_SHORTS_FPS}
            width={TEMPLATE_SHORTS_WIDTH}
            height={TEMPLATE_SHORTS_HEIGHT}
            defaultProps={entry.props}
          />
        ))}
      </Folder>
      {/* =====================================================================
          PRIMARY: Project 4 — Find the Odd Emoji (USA Edition)
          - 20s Intro (with Odd Emoji, Spot 3 Differences, Shuffle Box & Emoji Math montage)
          - 60 Quizzes: 42 Find the Odd Emoji + 18 Bonus (2 each of all 9 bonus formats)
          - 15s YouTube End Screen Outro
          - Fresh unused BGM tracks only (bgm_14, bgm_26, bgm_31, bgm_33)
         ===================================================================== */}
      <Still
        id="Project4-Thumbnail"
        component={Project4Thumbnail}
        width={1280}
        height={720}
      />
      <Still
        id="Project4-Thumbnail-2"
        component={Project4Thumbnail2}
        width={1280}
        height={720}
      />
      <Still
        id="Project4-Thumbnail-3"
        component={Project4Thumbnail3}
        width={1280}
        height={720}
      />

      <Composition<any, PandaPopVideoProps>
        id="Project4-FullEpisode"
        component={PandaPopVideo}
        durationInFrames={P4_FULL_EPISODE_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT4_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: true,
          includeOutro: true,
          introTheme: 'odd_emoji',
          introSecondsPerQuiz: 10,
          introFramesOverride: P6_INTRO_FRAMES,
          outroFramesOverride: GTW_OUTRO_FRAMES,
          outroVariant: 'gtw_endscreen',
          episodeVoicePrefix: 'P4_',
          enableBackgroundMusic: true,
          musicSeed: 20261228,
          includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
        }}
      />

      <Composition<any, PandaPopIntroProps>
        id="Project4-Intro-20s"
        component={PandaPopIntro}
        durationInFrames={P6_INTRO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          secondsPerQuiz: 10,
          theme: 'odd_emoji',
          episodeVoicePrefix: 'P4_',
          musicSeed: 20261228,
        }}
      />

      <Composition<any, PandaPopOutroProps>
        id="Project4-Outro-15s"
        component={PandaPopOutro}
        durationInFrames={GTW_OUTRO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          episodeVoicePrefix: 'P4_',
          musicSeed: 20261228,
          includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
          watermarkVariant: 'panda',
          outroVariant: 'gtw_endscreen',
        }}
      />

      <Composition<any, PandaPopVideoProps>
        id="Project4-60Quizzes"
        component={PandaPopVideo}
        durationInFrames={P4_60_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT4_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: false,
          includeOutro: false,
          introTheme: 'odd_emoji',
          episodeVoicePrefix: 'P4_',
          enableBackgroundMusic: true,
          musicSeed: 20261228,
          includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
        }}
      />

      <Folder name="Project4-Difficulty-Tiers">
        <Composition<any, PandaPopVideoProps>
          id="Project4-Tier1-Easy-Q01-to-Q12"
          component={PandaPopVideo}
          durationInFrames={P4_EASY_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT4_EASY_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'odd_emoji',
            episodeVoicePrefix: 'P4_',
            musicSeed: 20261228,
            includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project4-Tier2-Medium-Q13-to-Q30"
          component={PandaPopVideo}
          durationInFrames={P4_MEDIUM_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT4_MEDIUM_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'odd_emoji',
            episodeVoicePrefix: 'P4_',
            musicSeed: 20261228,
            includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project4-Tier3-Hard-Q31-to-Q48"
          component={PandaPopVideo}
          durationInFrames={P4_HARD_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT4_HARD_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'odd_emoji',
            episodeVoicePrefix: 'P4_',
            musicSeed: 20261228,
            includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project4-Tier4-Impossible-Q49-to-Q60"
          component={PandaPopVideo}
          durationInFrames={P4_IMPOSSIBLE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT4_IMPOSSIBLE_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'odd_emoji',
            episodeVoicePrefix: 'P4_',
            musicSeed: 20261228,
            includeOnlyTrackIds: PROJECT4_UNUSED_BGM_IDS,
          }}
        />
      </Folder>

      <Folder name="Project4-Bonus-All-18">
        {PROJECT4_BONUS_QUIZZES_18.map((quiz) => {
          const padId = String(quiz.id).padStart(2, '0');
          const compId = `P4-Q${padId}-${BONUS_TYPE_LABELS[quiz.bonusType]}`;
          return (
            <Composition<any, { quiz: BonusQuizItem }>
              key={`p4-b-${quiz.id}`}
              id={compId}
              component={BonusQuizScene}
              durationInFrames={getQuizTiming(quiz).totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
              defaultProps={{ quiz }}
            />
          );
        })}
      </Folder>

      {/* =====================================================================
          PRIMARY: Project 6 — Spot the Imposter Edition
          - 20s Intro (says 10 SECONDS while real timer runs 12s like Project 1)
          - 60 Quizzes: 43 Spot the Imposter + 17 Bonus (3 Shadow, 3 Shuffle, 5 Zoom In, 3 Mystery Box, 3 Memory Check)
          - 15s YouTube End Screen Outro (2 end screen video slots + center YouTube logo & Subscribe)
          - New Lilita One textured title font, 4-star octagonal badge, left-to-right magnifier timer, emoji texture bg
         ===================================================================== */}
      <Composition<any, PandaPopVideoProps>
        id="Project6-FullEpisode"
        component={PandaPopVideo}
        durationInFrames={P6_FULL_EPISODE_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT6_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: true,
          includeOutro: true,
          introTheme: 'project6',
          introSecondsPerQuiz: 10,
          introFramesOverride: P6_INTRO_FRAMES,
          outroFramesOverride: GTW_OUTRO_FRAMES,
          outroVariant: 'project6_endscreen',
          episodeVoicePrefix: 'EP6_',
          enableBackgroundMusic: true,
          musicSeed: 20261226,
          includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
        }}
      />

      <Composition<any, PandaPopIntroProps>
        id="Project6-Intro-20s"
        component={PandaPopIntro}
        durationInFrames={P6_INTRO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          secondsPerQuiz: 10,
          theme: 'project6',
          episodeVoicePrefix: 'EP6_',
          musicSeed: 20261226,
        }}
      />

      <Composition<any, PandaPopOutroProps>
        id="Project6-Outro-EndScreen-15s"
        component={PandaPopOutro}
        durationInFrames={GTW_OUTRO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          episodeVoicePrefix: 'EP6_',
          musicSeed: 20261226,
          includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
          watermarkVariant: 'project6',
          outroVariant: 'project6_endscreen',
        }}
      />

      <Still
        id="Project6-Thumbnail"
        component={Project6Thumbnail}
        width={1280}
        height={720}
      />

      <Still
        id="Project6-Thumbnail-2"
        component={Project6Thumbnail2}
        width={1280}
        height={720}
      />

      <Still
        id="Project6-Thumbnail-3"
        component={Project6Thumbnail3}
        width={1280}
        height={720}
      />

      <Composition<any, PandaPopVideoProps>
        id="Project6-60Quizzes"
        component={PandaPopVideo}
        durationInFrames={P6_60_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT6_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: false,
          includeOutro: false,
          introTheme: 'project6',
          episodeVoicePrefix: 'EP6_',
          enableBackgroundMusic: true,
          musicSeed: 20261226,
          includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
        }}
      />

      <Folder name="Project6-Difficulty-Tiers">
        <Composition<any, PandaPopVideoProps>
          id="Project6-Tier1-Easy-Q01-to-Q12"
          component={PandaPopVideo}
          durationInFrames={P6_EASY_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT6_EASY_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'project6',
            episodeVoicePrefix: 'EP6_',
            musicSeed: 20261226,
            includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project6-Tier2-Medium-Q13-to-Q30"
          component={PandaPopVideo}
          durationInFrames={P6_MEDIUM_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT6_MEDIUM_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'project6',
            episodeVoicePrefix: 'EP6_',
            musicSeed: 20261226,
            includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project6-Tier3-Hard-Q31-to-Q48"
          component={PandaPopVideo}
          durationInFrames={P6_HARD_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT6_HARD_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'project6',
            episodeVoicePrefix: 'EP6_',
            musicSeed: 20261226,
            includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project6-Tier4-Impossible-Q49-to-Q60"
          component={PandaPopVideo}
          durationInFrames={P6_IMPOSSIBLE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT6_IMPOSSIBLE_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'project6',
            episodeVoicePrefix: 'EP6_',
            musicSeed: 20261226,
            includeOnlyTrackIds: PROJECT6_NEW_BGM_IDS,
          }}
        />
      </Folder>

      <Folder name="Project6-Bonus-All-17">
        {PROJECT6_BONUS_QUIZZES_17.map((quiz) => {
          const padId = String(quiz.id).padStart(2, '0');
          const compId = `P6-Q${padId}-${BONUS_TYPE_LABELS[quiz.bonusType]}`;
          return (
            <Composition<any, { quiz: BonusQuizItem }>
              key={`p6-b-${quiz.id}`}
              id={compId}
              component={BonusQuizScene}
              durationInFrames={getQuizTiming(quiz).totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
              defaultProps={{ quiz }}
            />
          );
        })}
      </Folder>

      {/* =====================================================================
          ARCHIVE: Guess the Word — Episode 1 (USA Edition)
          - 21s Intro (with preview montage) + 60 Quizzes (48 Word + 12 Bonus every 5th) + 15s YouTube End Screen Outro
          - 10s Timer with Rocket emoji + starry cosmic draining bar
          - Fresh BGM (excludes Ep1/2/3 used tracks, includes famous quiz tracks bgm_30..34)
         ===================================================================== */}
      <Folder name="GTW-EP1-Archive">
      <Composition<any, PandaPopVideoProps>
        id="GTW-EP1-FullEpisode"
        component={PandaPopVideo}
        durationInFrames={GTW1_FULL_EPISODE_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: GTW_EP1_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: true,
          includeOutro: true,
          introTheme: 'guess_the_word',
          introSecondsPerQuiz: 10,
          introFramesOverride: GTW_INTRO_FRAMES,
          outroFramesOverride: GTW_OUTRO_FRAMES,
          outroVariant: 'gtw_endscreen',
          episodeVoicePrefix: 'GTW1_',
          enableBackgroundMusic: true,
          musicSeed: 20261224,
          excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
        }}
      />

      <Composition<any, PandaPopIntroProps>
        id="GTW-EP1-Intro-21s"
        component={PandaPopIntro}
        durationInFrames={GTW_INTRO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          secondsPerQuiz: 10,
          theme: 'guess_the_word',
          episodeVoicePrefix: 'GTW1_',
          musicSeed: 20261224,
        }}
      />

      <Composition<any, PandaPopOutroProps>
        id="GTW-EP1-Outro-EndScreen-15s"
        component={PandaPopOutro}
        durationInFrames={GTW_OUTRO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          episodeVoicePrefix: 'GTW1_',
          musicSeed: 20261224,
          excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
          watermarkVariant: 'guess_the_word',
          outroVariant: 'gtw_endscreen',
        }}
      />

      <Composition<any, PandaPopVideoProps>
        id="GTW-EP1-60Quizzes"
        component={PandaPopVideo}
        durationInFrames={GTW1_60_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: GTW_EP1_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: false,
          includeOutro: false,
          introTheme: 'guess_the_word',
          episodeVoicePrefix: 'GTW1_',
          enableBackgroundMusic: true,
          musicSeed: 20261224,
          excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
        }}
      />

      <Folder name="GTW-EP1-Difficulty-Tiers">
        <Composition<any, PandaPopVideoProps>
          id="GTW-Tier1-Easy-Q01-to-Q15"
          component={PandaPopVideo}
          durationInFrames={GTW1_EASY_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: GTW_EP1_EASY_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'guess_the_word',
            episodeVoicePrefix: 'GTW1_',
            musicSeed: 20261224,
            excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="GTW-Tier2-Medium-Q16-to-Q35"
          component={PandaPopVideo}
          durationInFrames={GTW1_MEDIUM_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: GTW_EP1_MEDIUM_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'guess_the_word',
            episodeVoicePrefix: 'GTW1_',
            musicSeed: 20261224,
            excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="GTW-Tier3-Hard-Q36-to-Q50"
          component={PandaPopVideo}
          durationInFrames={GTW1_HARD_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: GTW_EP1_HARD_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'guess_the_word',
            episodeVoicePrefix: 'GTW1_',
            musicSeed: 20261224,
            excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="GTW-Tier4-Impossible-Q51-to-Q60"
          component={PandaPopVideo}
          durationInFrames={GTW1_IMPOSSIBLE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: GTW_EP1_IMPOSSIBLE_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'guess_the_word',
            episodeVoicePrefix: 'GTW1_',
            musicSeed: 20261224,
            excludeTrackIds: EPISODE_1_2_3_USED_BGM_IDS,
          }}
        />
      </Folder>

      <Folder name="GTW-EP1-Bonus-All-12">
        {GTW_EP1_BONUS_QUIZZES.map((quiz) => {
          const padId = String(quiz.id).padStart(2, '0');
          const compId = `GTW-Q${padId}-${BONUS_TYPE_LABELS[quiz.bonusType]}`;
          return (
            <Composition<any, { quiz: BonusQuizItem }>
              key={`gtw-b-${quiz.id}`}
              id={compId}
              component={BonusQuizScene}
              durationInFrames={getQuizTiming(quiz).totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
              defaultProps={{ quiz }}
            />
          );
        })}
      </Folder>

      <Folder name="GTW-EP1-Thumbnails">
        <Still
          id="GTW-EP1-Thumbnail-1"
          component={GtwEp1Thumbnail1}
          width={1280}
          height={720}
        />
        <Still
          id="GTW-EP1-Thumbnail-2"
          component={GtwEp1Thumbnail2}
          width={1280}
          height={720}
        />
        <Still
          id="GTW-EP1-Thumbnail-3"
          component={GtwEp1Thumbnail3}
          width={1280}
          height={720}
        />
      </Folder>
      </Folder>

      {/* =====================================================================
          ARCHIVE: Project 3 Superhero Edition (29s Intro + 60 Quizzes + 14s Outro)
          - Zero Project 1 or Project 2 BGM tracks (excludeTrackIds = EPISODE_1_AND_2_USED_BGM_IDS)
          - Intro states 10 SECONDS while actual quizzes run 13s
          - Ready for ElevenLabs voiceover cues under EP3_ prefix
         ===================================================================== */}
      <Folder name="Project-3-Superhero-Archive">
      <Composition<any, PandaPopVideoProps>
        id="Project3-FullEpisode"
        component={PandaPopVideo}
        durationInFrames={P3_FULL_EPISODE_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT3_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: true,
          includeOutro: true,
          introTheme: 'superhero',
          introSecondsPerQuiz: 10,
          episodeVoicePrefix: 'EP3_',
          enableBackgroundMusic: true,
          musicSeed: 20261220,
          excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
        }}
      />

      <Composition<any, PandaPopVideoProps>
        id="PandaPopFullEpisode"
        component={PandaPopVideo}
        durationInFrames={P3_FULL_EPISODE_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT3_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: true,
          includeOutro: true,
          introTheme: 'superhero',
          introSecondsPerQuiz: 10,
          episodeVoicePrefix: 'EP3_',
          enableBackgroundMusic: true,
          musicSeed: 20261220,
          excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
        }}
      />

      {/* Standalone Project 3 Superhero Intro (29s, states 10 SECONDS) & Outro (14s) */}
      <Composition<any, PandaPopIntroProps>
        id="Project3-Intro"
        component={PandaPopIntro}
        durationInFrames={TIMINGS.introFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          secondsPerQuiz: 10,
          theme: 'superhero',
          episodeVoicePrefix: 'EP3_',
        }}
      />

      <Composition<any, PandaPopOutroProps>
        id="Project3-Outro"
        component={PandaPopOutro}
        durationInFrames={TIMINGS.outroFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          totalQuestions: 60,
          episodeVoicePrefix: 'EP3_',
          musicSeed: 20261220,
          excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
          watermarkVariant: 'superhero',
        }}
      />

      {/* Project 3 — 60 Quizzes Only (No Intro / No Outro) */}
      <Composition<any, PandaPopVideoProps>
        id="Project3-60Quizzes"
        component={PandaPopVideo}
        durationInFrames={P3_FULL_60_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: PROJECT3_QUIZZES_60,
          showLevelTransitions: true,
          includeIntro: false,
          includeOutro: false,
          introTheme: 'superhero',
          episodeVoicePrefix: 'EP3_',
          enableBackgroundMusic: true,
          musicSeed: 20261220,
          excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
        }}
      />

      {/* Project 3 — 3 YouTube Thumbnails (1280x720) */}
      <Still
        id="Project3-Thumbnail-1"
        component={Project3Thumbnail1}
        width={1280}
        height={720}
      />
      <Still
        id="Project3-Thumbnail-2"
        component={Project3Thumbnail2}
        width={1280}
        height={720}
      />
      <Still
        id="Project3-Thumbnail-3"
        component={Project3Thumbnail3}
        width={1280}
        height={720}
      />

      <Folder name="Bonus-Templates-All-9">
        {[
          { id: 'Sample-CorrectShadow', quiz: BONUS_SAMPLE_QUIZZES[1] },
          { id: 'Sample-ShuffleBox', quiz: BONUS_SAMPLE_QUIZZES[2] },
          { id: 'Sample-EmojiMath', quiz: BONUS_SAMPLE_QUIZZES[3] },
          { id: 'Sample-PuzzlePieces', quiz: BONUS_SAMPLE_QUIZZES[5] },
          { id: 'Sample-SpotDifferences', quiz: BONUS_SAMPLE_QUIZZES[6] },
          { id: 'Sample-SpotImposter', quiz: BONUS_SAMPLE_QUIZZES[0] },
          {
            id: 'Sample-MysteryBox',
            quiz: GTW_EP1_BONUS_QUIZZES.find((q) => q.bonusType === 'mystery_box')!,
          },
          {
            id: 'Sample-MemoryCheck',
            quiz: GTW_EP1_BONUS_QUIZZES.find((q) => q.bonusType === 'memory_check')!,
          },
          { id: 'Sample-ZoomInMystery', quiz: ZOOM_IN_MYSTERY_SAMPLE_QUIZ },
        ].map(({ id, quiz }) => (
          <Composition<any, { quiz: BonusQuizItem }>
            key={id}
            id={id}
            component={BonusQuizScene}
            durationInFrames={getQuizTiming(quiz).totalFrames}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{ quiz }}
          />
        ))}
      </Folder>

      {/* Quick 4-Format Bonus Sampler for Project 3 */}

      {/* Quick 4-Format Bonus Sampler for Project 3 */}
      <Composition<any, PandaPopVideoProps>
        id="BonusQuizShowcase"
        component={PandaPopVideo}
        durationInFrames={P3_BONUS_SHOWCASE_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          quizzes: P3_BONUS_SAMPLE_4,
          showLevelTransitions: false,
          includeIntro: false,
          includeOutro: false,
          introTheme: 'superhero',
          episodeVoicePrefix: 'EP3_',
          enableBackgroundMusic: true,
          musicSeed: 20261221,
          excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
        }}
      />

      {/* Per-Level Tier Previews for Project 3 */}
      <Folder name="Difficulty-Tiers">
        <Composition<any, PandaPopVideoProps>
          id="Tier1-Easy-Q01-to-Q12"
          component={PandaPopVideo}
          durationInFrames={P3_EASY_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT3_EASY_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'superhero',
            episodeVoicePrefix: 'EP3_',
            musicSeed: 20261220,
            excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Tier2-Medium-Q13-to-Q30"
          component={PandaPopVideo}
          durationInFrames={P3_MEDIUM_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT3_MEDIUM_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'superhero',
            episodeVoicePrefix: 'EP3_',
            musicSeed: 20261220,
            excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Tier3-Hard-Q31-to-Q48"
          component={PandaPopVideo}
          durationInFrames={P3_HARD_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT3_HARD_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'superhero',
            episodeVoicePrefix: 'EP3_',
            musicSeed: 20261220,
            excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Tier4-Impossible-Q49-to-Q60"
          component={PandaPopVideo}
          durationInFrames={P3_IMPOSSIBLE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT3_IMPOSSIBLE_QUIZZES,
            showLevelTransitions: true,
            introTheme: 'superhero',
            episodeVoicePrefix: 'EP3_',
            musicSeed: 20261220,
            excludeTrackIds: EPISODE_1_AND_2_USED_BGM_IDS,
          }}
        />
      </Folder>

      {/* Direct Single-Quiz Inspection for All 21 Project 3 Bonus Rounds */}
      <Folder name="Bonus-Quizzes-All-21">
        {ALL_15_P3_BONUS_QUIZZES.map((quiz) => {
          const padId = String(quiz.id).padStart(2, '0');
          const compId = `Q${padId}-${BONUS_TYPE_LABELS[quiz.bonusType]}`;
          return (
            <Composition<any, { quiz: BonusQuizItem }>
              key={quiz.id}
              id={compId}
              component={BonusQuizScene}
              durationInFrames={getQuizTiming(quiz).totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
              defaultProps={{ quiz }}
            />
          );
        })}
      </Folder>
      </Folder>

      {/* Preserved Project 2 (Food Edition) */}
      <Folder name="Project-2-Food-Archive">
        <Composition<any, PandaPopVideoProps>
          id="Project2-FullEpisode"
          component={PandaPopVideo}
          durationInFrames={P2_FULL_EPISODE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT2_QUIZZES_60,
            showLevelTransitions: true,
            includeIntro: true,
            includeOutro: true,
            introTheme: 'food',
            introSecondsPerQuiz: 10,
            episodeVoicePrefix: 'EP2_',
            enableBackgroundMusic: true,
            musicSeed: 20261218,
            excludeTrackIds: EPISODE_1_USED_BGM_IDS,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Project2-60Quizzes"
          component={PandaPopVideo}
          durationInFrames={P2_FULL_60_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: PROJECT2_QUIZZES_60,
            showLevelTransitions: true,
            includeIntro: false,
            includeOutro: false,
            episodeVoicePrefix: 'EP2_',
            enableBackgroundMusic: true,
            musicSeed: 20261218,
            excludeTrackIds: EPISODE_1_USED_BGM_IDS,
          }}
        />
      </Folder>

      {/* Preserved Episode 1 (Animals) & Standalone Brand Clips */}
      <Folder name="Episode-1-Animals-Archive">
        <Still<any, PandaPopThumbnailProps>
          id="PandaPopThumbnail"
          component={PandaPopThumbnail}
          width={1280}
          height={720}
          defaultProps={{
            prefixText: 'FIND THE ODD',
            highlightText: 'PANDA',
            cols: 16,
            rows: 7,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Ep1-FullEpisode"
          component={PandaPopVideo}
          durationInFrames={EP1_FULL_EPISODE_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: EP1_QUIZZES_60,
            showLevelTransitions: true,
            includeIntro: true,
            includeOutro: true,
            enableBackgroundMusic: true,
            musicSeed: 20261212,
          }}
        />
        <Composition<any, PandaPopVideoProps>
          id="Ep1-60Quizzes"
          component={PandaPopVideo}
          durationInFrames={EP1_60_DURATION}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            quizzes: EP1_QUIZZES_60,
            showLevelTransitions: true,
          }}
        />
        <Composition<any, PandaPopSubscribeClipProps>
          id="SubscribeButtonClip"
          component={PandaPopSubscribeClip}
          durationInFrames={420}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            showLogo: false,
          }}
        />
      </Folder>
    </>
  );
};
