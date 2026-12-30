import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { PandaPopAudioMixer } from '../audio/AudioMixer';
import { BonusQuizScene } from '../components/bonus/BonusQuizScene';
import { GuessTheWordQuiz } from '../components/GuessTheWordQuiz';
import { GTW_INTRO_FRAMES, P5_INTRO_FRAMES, P6_INTRO_FRAMES, PandaPopIntro } from '../components/IntroVideo';
import { LevelCard } from '../components/LevelCard';
import { GTW_OUTRO_FRAMES, PandaPopOutro } from '../components/OutroVideo';
import {
  getP5CtaFrames,
  Project5CtaBumper,
  Project5CtaType,
  Project5LevelCard,
  Project5QuizTransition,
} from '../components/Project5Transitions';
import { QuizScene } from '../components/QuizScene';
import { QuizTransition } from '../components/QuizTransition';
import { getVoiceCue } from '../data/voiceover';
import {
  AnyQuizItem,
  DifficultyLevel,
  EpisodeTheme,
  getLevelTransitionFrames,
  getQuizTiming,
  isBonusQuiz,
  isGuessTheWordQuiz,
  TIMINGS,
  WatermarkVariant,
} from '../types';

export type PandaPopVideoProps = {
  quizzes: AnyQuizItem[];
  showLevelTransitions?: boolean;
  includeIntro?: boolean;
  includeOutro?: boolean;
  enableBackgroundMusic?: boolean;
  musicSeed?: number;
  excludeTrackIds?: string[];
  includeOnlyTrackIds?: string[];
  introTheme?: EpisodeTheme;
  introSecondsPerQuiz?: number;
  episodeVoicePrefix?: string | null;
  introFramesOverride?: number;
  outroFramesOverride?: number;
  outroVariant?: 'standard' | 'gtw_endscreen' | 'project6_endscreen';
  /** Optional custom CTA bumpers played after specified difficulty tiers (e.g. Project 5 2027) */
  ctaBumpersAfterTier?: Partial<Record<DifficultyLevel, Project5CtaType>>;
  /** Optional brand-new 2027 transitions (Project5LevelCard & Project5QuizTransition) */
  use2027Transitions?: boolean;
};

export function calculateEpisodeFrames(
  quizzes: AnyQuizItem[],
  showLevelTransitions = true,
  includeIntro = false,
  includeOutro = false,
  introFramesOverride?: number,
  outroFramesOverride?: number,
  ctaBumpersAfterTier?: Partial<Record<DifficultyLevel, Project5CtaType>>
): number {
  let total = 0;
  if (includeIntro) {
    total += introFramesOverride ?? TIMINGS.introFrames;
  }
  quizzes.forEach((quiz, idx) => {
    const showLevelTransition =
      showLevelTransitions &&
      (idx === 0 || quiz.difficulty !== quizzes[idx - 1].difficulty);
    if (showLevelTransition) {
      total += getLevelTransitionFrames(quiz.difficulty);
    }
    total += TIMINGS.quizNumberTransitionFrames;
    total += getQuizTiming(quiz).totalFrames;

    const isTierEnd =
      idx === quizzes.length - 1 || quiz.difficulty !== quizzes[idx + 1].difficulty;
    const tierCta = isTierEnd ? ctaBumpersAfterTier?.[quiz.difficulty] : undefined;
    if (tierCta) {
      total += getP5CtaFrames(tierCta);
    }
  });
  if (includeOutro) {
    total += outroFramesOverride ?? TIMINGS.outroFrames;
  }
  return total;
}

export const PandaPopVideo: React.FC<PandaPopVideoProps> = ({
  quizzes,
  showLevelTransitions = true,
  includeIntro = false,
  includeOutro = false,
  enableBackgroundMusic = true,
  musicSeed = 20261212,
  excludeTrackIds,
  includeOnlyTrackIds,
  introTheme = 'animals',
  introSecondsPerQuiz = 10,
  episodeVoicePrefix = '',
  introFramesOverride,
  outroFramesOverride,
  outroVariant = 'standard',
  ctaBumpersAfterTier,
  use2027Transitions = false,
}) => {
  const effectiveIntroFrames =
    introFramesOverride ??
    (introTheme === 'odd_emoji_2027'
      ? P5_INTRO_FRAMES
      : introTheme === 'project6' || introTheme === 'odd_emoji'
      ? P6_INTRO_FRAMES
      : introTheme === 'guess_the_word'
      ? GTW_INTRO_FRAMES
      : TIMINGS.introFrames);
  const effectiveOutroFrames =
    outroFramesOverride ??
    (outroVariant === 'gtw_endscreen' || outroVariant === 'project6_endscreen'
      ? GTW_OUTRO_FRAMES
      : TIMINGS.outroFrames);

  let cursor = 0;
  const introFrom = cursor;
  if (includeIntro) {
    cursor += effectiveIntroFrames;
  }

  const watermarkVariant: WatermarkVariant =
    introTheme === 'odd_emoji_2027' || episodeVoicePrefix === 'P5_'
      ? 'odd_emoji_2027'
      : introTheme === 'project6' || episodeVoicePrefix === 'EP6_'
      ? 'project6'
      : introTheme === 'guess_the_word' || episodeVoicePrefix === 'GTW1_'
      ? 'guess_the_word'
      : introTheme === 'superhero' || episodeVoicePrefix === 'EP3_'
      ? 'superhero'
      : 'panda';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B132B'
      }}
    >
      {enableBackgroundMusic && (
        <PandaPopAudioMixer
          quizzes={quizzes}
          showLevelTransitions={showLevelTransitions}
          includeIntro={includeIntro}
          includeOutro={includeOutro}
          introFramesOverride={effectiveIntroFrames}
          musicSeed={musicSeed}
          excludeTrackIds={excludeTrackIds}
          includeOnlyTrackIds={includeOnlyTrackIds}
          episodeVoicePrefix={episodeVoicePrefix}
          ctaBumpersAfterTier={ctaBumpersAfterTier}
        />
      )}

      {includeIntro && (
        <Sequence from={introFrom} durationInFrames={effectiveIntroFrames}>
          <PandaPopIntro
            totalQuestions={quizzes.length}
            secondsPerQuiz={introSecondsPerQuiz}
            theme={introTheme}
            episodeVoicePrefix={episodeVoicePrefix}
            enableStandaloneMusic={false}
          />
        </Sequence>
      )}

      {quizzes.map((quiz, idx) => {
        const showLevelTransition =
          showLevelTransitions &&
          (idx === 0 || quiz.difficulty !== quizzes[idx - 1].difficulty);

        const levelDur = getLevelTransitionFrames(quiz.difficulty);
        const levelFrom = cursor;
        if (showLevelTransition) {
          cursor += levelDur;
        }

        const quizTransFrom = cursor;
        cursor += TIMINGS.quizNumberTransitionFrames;

        const quizDuration = getQuizTiming(quiz).totalFrames;
        const quizSceneFrom = cursor;
        cursor += quizDuration;

        const isTierEnd =
          idx === quizzes.length - 1 ||
          quiz.difficulty !== quizzes[idx + 1].difficulty;
        const tierCtaType =
          isTierEnd ? ctaBumpersAfterTier?.[quiz.difficulty] : undefined;
        const ctaFrom = cursor;
        const ctaDur = tierCtaType ? getP5CtaFrames(tierCtaType) : 0;
        if (tierCtaType) {
          cursor += ctaDur;
        }

        const levelCueId =
          episodeVoicePrefix === null
            ? ''
            : `${episodeVoicePrefix}LVL_${quiz.difficulty.toUpperCase()}`;
        const levelCue =
          showLevelTransition && levelCueId ? getVoiceCue(levelCueId) : undefined;
        // Ensure LVL_IMPOSSIBLE (5.54s) finishes cleanly before Q49's prompt starts
        const q49Delay =
          showLevelTransition && levelCue
            ? Math.max(
                10,
                levelCue.durationFrames + 4 + 14 - (levelDur + TIMINGS.quizNumberTransitionFrames)
              )
            : 10;

        const localWatermark: WatermarkVariant =
          introTheme === 'odd_emoji_2027' || episodeVoicePrefix === 'P5_'
            ? 'odd_emoji_2027'
            : introTheme === 'project6' || episodeVoicePrefix === 'EP6_'
            ? 'project6'
            : introTheme === 'guess_the_word' || episodeVoicePrefix === 'GTW1_'
            ? 'guess_the_word'
            : introTheme === 'superhero' || episodeVoicePrefix === 'EP3_'
            ? 'superhero'
            : 'panda';

        return (
          <React.Fragment key={`${quiz.id}-${idx}`}>
            {/* 1. Custom Level Transition Video (EASY / MEDIUM / HARD / IMPOSSIBLE) */}
            {showLevelTransition && (
              <Sequence from={levelFrom} durationInFrames={levelDur}>
                {use2027Transitions ? (
                  <Project5LevelCard level={quiz.difficulty} />
                ) : (
                  <LevelCard
                    level={quiz.difficulty}
                    watermarkVariant={localWatermark}
                  />
                )}
              </Sequence>
            )}

            {/* Episode-level Voiceover for Level Announcement (allows natural tail across transition) */}
            {levelCue && (
              <Sequence
                from={levelFrom + 4}
                durationInFrames={levelCue.durationFrames}
              >
                <Audio src={staticFile(levelCue.file)} volume={1} />
              </Sequence>
            )}

            {/* 2. Custom Quiz Transition + Quiz Number Animation */}
            <Sequence
              from={quizTransFrom}
              durationInFrames={TIMINGS.quizNumberTransitionFrames}
            >
              {use2027Transitions ? (
                <Project5QuizTransition
                  quizNumber={quiz.id}
                  paletteKey={quiz.palette}
                  difficulty={quiz.difficulty}
                />
              ) : (
                <QuizTransition
                  quizNumber={quiz.id}
                  paletteKey={quiz.palette}
                  difficulty={quiz.difficulty}
                  watermarkVariant={localWatermark}
                />
              )}
            </Sequence>

            {/* 3. Actual Quiz Scene (Standard Grid, Guess the Word, or Bonus Format) */}
            <Sequence from={quizSceneFrom} durationInFrames={quizDuration}>
              {isBonusQuiz(quiz) ? (
                <BonusQuizScene quiz={quiz} enableStandaloneMusic={false} />
              ) : isGuessTheWordQuiz(quiz) ? (
                <GuessTheWordQuiz
                  quiz={quiz}
                  voicePromptOffsetFrames={q49Delay}
                />
              ) : (
                <QuizScene quiz={quiz} voicePromptOffsetFrames={q49Delay} />
              )}
            </Sequence>

            {/* 4. Optional Custom Animated CTA Bumper after Tier End (Subscribe / Like / Comment) */}
            {tierCtaType && (
              <Sequence from={ctaFrom} durationInFrames={ctaDur}>
                <Project5CtaBumper
                  type={tierCtaType}
                  totalQuestions={quizzes.length}
                  episodeVoicePrefix={episodeVoicePrefix}
                />
              </Sequence>
            )}
          </React.Fragment>
        );
      })}

      {includeOutro && (
        <Sequence from={cursor} durationInFrames={effectiveOutroFrames}>
          <PandaPopOutro
            totalQuestions={quizzes.length}
            episodeVoicePrefix={episodeVoicePrefix}
            excludeTrackIds={excludeTrackIds}
            includeOnlyTrackIds={includeOnlyTrackIds}
            enableStandaloneMusic={false}
            watermarkVariant={watermarkVariant}
            outroVariant={outroVariant}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
