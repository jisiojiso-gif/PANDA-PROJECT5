import {
  AnyQuizItem,
  BonusQuizItem,
  BoxSlotIndex,
  DIFFICULTY_GRIDS,
  DifficultyLevel,
  ImposterPlacement,
  PaletteKey,
  QuizItem,
} from '../types';
import { getVoiceCue } from './voiceover';

interface StandardEntry {
  iconNum: number;
  label: string;
  oddRow: number;
  oddCol: number;
}

const PALETTE_CYCLE: PaletteKey[] = [
  'sky',
  'orange',
  'purple',
  'green',
  'pink',
  'blue',
  'crimson',
];

function paletteForQuizId(id: number): PaletteKey {
  return PALETTE_CYCLE[(id - 1) % PALETTE_CYCLE.length];
}

const P5_TIMER_FRAMES = 780; // 13.00s @ 60fps
const P5_REVEAL_FRAMES = 270; // 4.50s @ 60fps
const P5_PRE_TIMER_FRAMES = 300; // 5.00s peek/memorize window

const SWAPS_A: Array<[BoxSlotIndex, BoxSlotIndex]> = [
  [0, 1],
  [1, 2],
  [0, 2],
  [0, 1],
  [1, 2],
  [0, 1],
];
const SWAPS_B: Array<[BoxSlotIndex, BoxSlotIndex]> = [
  [1, 2],
  [0, 1],
  [1, 2],
  [0, 2],
  [0, 1],
  [1, 2],
];
const SWAPS_C: Array<[BoxSlotIndex, BoxSlotIndex]> = [
  [0, 2],
  [1, 2],
  [0, 1],
  [1, 2],
  [0, 2],
  [0, 1],
];

/**
 * 43 Unique "Find the Odd Emoji" standard rounds (from 45 generated icon pairs, dropping #19 & #39
 * per user request to total exactly 70 quizzes: 43 Odd Emoji + 27 Bonus Quizzes = 70!).
 */
const EASY_STD: StandardEntry[] = [
  { iconNum: 1, label: '2027 Gold Balloons', oddRow: 2, oddCol: 8 },
  { iconNum: 4, label: '2026 USA Soccer Ball', oddRow: 1, oddCol: 10 },
  { iconNum: 3, label: 'Confetti Party Popper', oddRow: 3, oddCol: 9 },
  { iconNum: 9, label: 'Football Helmet', oddRow: 3, oddCol: 4 },
  { iconNum: 5, label: 'Uncle Sam Top Hat', oddRow: 3, oddCol: 2 },
  { iconNum: 19, label: 'Texas Cowboy Boot', oddRow: 2, oddCol: 5 },
  { iconNum: 11, label: 'Miami Neon Palm Tree', oddRow: 1, oddCol: 6 },
  { iconNum: 8, label: 'Artemis Moon Rocket', oddRow: 0, oddCol: 9 },
  { iconNum: 2, label: '2027 Party Glasses', oddRow: 1, oddCol: 3 },
  { iconNum: 10, label: 'Popcorn & 3D Glasses', oddRow: 2, oddCol: 10 },
  { iconNum: 7, label: '2027 Party Cupcake', oddRow: 4, oddCol: 7 },
  { iconNum: 12, label: 'JAN 1 2027 Calendar', oddRow: 4, oddCol: 3 },
];

const MEDIUM_STD: StandardEntry[] = [
  { iconNum: 14, label: 'Liberty Torch', oddRow: 4, oddCol: 3 },
  { iconNum: 20, label: 'Western Cowboy Hat', oddRow: 4, oddCol: 11 },
  { iconNum: 15, label: 'Gold Soccer Trophy', oddRow: 1, oddCol: 11 },
  { iconNum: 21, label: '3D Golden Star', oddRow: 2, oddCol: 2 },
  { iconNum: 16, label: 'Sunburst Sparkler Wand', oddRow: 3, oddCol: 4 },
  { iconNum: 13, label: '2027 Disco Ball', oddRow: 2, oddCol: 10 },
  { iconNum: 17, label: 'Winter Snowflake Medal', oddRow: 4, oddCol: 9 },
  { iconNum: 39, label: 'USA Bomb Pop Popsicle', oddRow: 2, oddCol: 7 },
  { iconNum: 18, label: 'Pastel Swirl Milkshake', oddRow: 1, oddCol: 6 },
  { iconNum: 22, label: 'Sparkling Juice Flutes', oddRow: 3, oddCol: 12 },
  { iconNum: 23, label: '2027 Gym Dumbbell', oddRow: 1, oddCol: 8 },
  { iconNum: 24, label: '2027 Gold Shield Crest', oddRow: 4, oddCol: 5 },
];

const HARD_STD: StandardEntry[] = [
  { iconNum: 26, label: 'Greek Odyssey Helmet', oddRow: 2, oddCol: 4 },
  { iconNum: 28, label: 'Pickleball Paddle', oddRow: 1, oddCol: 12 },
  { iconNum: 25, label: 'Liberty Bell', oddRow: 4, oddCol: 11 },
  { iconNum: 31, label: 'Bald Eagle', oddRow: 5, oddCol: 6 },
  { iconNum: 27, label: 'Next-Gen Controller', oddRow: 5, oddCol: 13 },
  { iconNum: 33, label: '2027 Piggy Bank', oddRow: 4, oddCol: 8 },
  { iconNum: 29, label: 'Championship Basketball', oddRow: 4, oddCol: 3 },
  { iconNum: 30, label: 'Pastel Tumbler Cup', oddRow: 2, oddCol: 10 },
  { iconNum: 34, label: 'Blue Laser Sword', oddRow: 2, oddCol: 2 },
  { iconNum: 32, label: 'Straw Hat & Mic', oddRow: 1, oddCol: 13 },
  { iconNum: 35, label: '2027 LED Scoreboard', oddRow: 5, oddCol: 11 },
];

const IMPOSSIBLE_STD: StandardEntry[] = [
  { iconNum: 36, label: 'Moon-Visor Helmet', oddRow: 5, oddCol: 13 },
  { iconNum: 37, label: 'NYC Yellow Taxi', oddRow: 2, oddCol: 4 },
  { iconNum: 38, label: 'Dubai Chocolate Bar', oddRow: 6, oddCol: 11 },
  { iconNum: 40, label: 'Gold Award & Envelope', oddRow: 1, oddCol: 15 },
  { iconNum: 41, label: 'AI Robot Buddy', oddRow: 5, oddCol: 3 },
  { iconNum: 42, label: 'Ice Snowflake Tiara', oddRow: 3, oddCol: 14 },
  { iconNum: 43, label: 'USA Firework Bundle', oddRow: 6, oddCol: 6 },
  { iconNum: 44, label: '11:59:59 Watch', oddRow: 2, oddCol: 12 },
  { iconNum: 45, label: '2027 PandaPop Mascot', oddRow: 5, oddCol: 9 },
];

function makeOddEmoji(
  id: number,
  difficulty: DifficultyLevel,
  entry: StandardEntry
): QuizItem {
  const pad = String(entry.iconNum).padStart(2, '0');
  const grid = DIFFICULTY_GRIDS[difficulty];
  return {
    kind: 'standard',
    id,
    difficulty,
    palette: paletteForQuizId(id),
    promptPrefix: 'FIND THE',
    promptHighlight: 'ODD EMOJI',
    promptSuffix: '',
    mainImageSrc: `project5/icons/icon_${pad}_main.png`,
    oddImageSrc: `project5/icons/icon_${pad}_odd.png`,
    animalLabel: entry.label,
    oddRow: Math.min(entry.oddRow, grid.rows - 1),
    oddCol: Math.min(entry.oddCol, grid.cols - 1),
    timerFrames: P5_TIMER_FRAMES,
    revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q',
    chromeVariant: 'project5',
  };
}

function imposterSpots(
  quizId: number,
  prefix: string,
  rows: number,
  cols: number
): ImposterPlacement[] {
  const midR = Math.floor(rows / 2);
  const midC = Math.floor(cols / 2);
  const quads = [
    { r0: 0, r1: Math.max(0, midR - 1), c0: 1, c1: Math.max(1, midC - 1) },
    { r0: 0, r1: Math.max(0, midR - 1), c0: midC + 1, c1: Math.max(midC + 1, cols - 2) },
    { r0: midR + 1, r1: Math.max(midR + 1, rows - 1), c0: 1, c1: Math.max(1, midC - 1) },
    { r0: midR + 1, r1: Math.max(midR + 1, rows - 1), c0: midC + 1, c1: Math.max(midC + 1, cols - 2) },
  ];
  return [0, 1, 2, 3].map((i) => {
    const q = quads[(i + quizId) % 4];
    const row = q.r0 + ((quizId * 3 + i * 5) % (q.r1 - q.r0 + 1));
    const col = q.c0 + ((quizId * 7 + i * 3) % (q.c1 - q.c0 + 1));
    return {
      row,
      col,
      imposterImageSrc: `project5/bonus/imposter/${prefix}_imp${i + 1}.png`,
      label: `Imposter ${i + 1}`,
    };
  });
}

function makePuzzleCutouts(p: [number, number, number]) {
  return {
    cutouts: [
      { index: 0, x: 205, y: 25, size: 130, tabs: { top: 0, right: 1, bottom: -1, left: 0 } as const, correctPieceId: p[0] },
      { index: 1, x: 165, y: 365, size: 135, tabs: { top: -1, right: 1, bottom: 0, left: 1 } as const, correctPieceId: p[1] },
      { index: 2, x: 385, y: 405, size: 135, tabs: { top: 1, right: 0, bottom: 1, left: -1 } as const, correctPieceId: p[2] },
    ],
    pieces: [
      { id: 1, cutoutIndex: 0, tabs: { top: 0, right: 1, bottom: -1, left: 0 } as const, isCorrect: p[0] === 1, decoyVariant: p[0] === 1 ? undefined : ('tinted' as const) },
      { id: 2, cutoutIndex: 0, tabs: { top: 0, right: 1, bottom: -1, left: 0 } as const, isCorrect: p[0] === 2, decoyVariant: p[0] === 2 ? undefined : ('tinted' as const) },
      { id: 3, cutoutIndex: 1, tabs: { top: -1, right: 1, bottom: 0, left: 1 } as const, isCorrect: p[1] === 3, decoyVariant: p[1] === 3 ? undefined : ('flipped' as const) },
      { id: 4, cutoutIndex: 1, tabs: { top: -1, right: 1, bottom: 0, left: 1 } as const, isCorrect: p[1] === 4, decoyVariant: p[1] === 4 ? undefined : ('flipped' as const) },
      { id: 5, cutoutIndex: 2, tabs: { top: 1, right: 0, bottom: 1, left: -1 } as const, isCorrect: p[2] === 5, decoyVariant: p[2] === 5 ? undefined : ('shifted' as const), shiftX: 90, shiftY: -50 },
      { id: 6, cutoutIndex: 2, tabs: { top: 1, right: 0, bottom: 1, left: -1 } as const, isCorrect: p[2] === 6, decoyVariant: p[2] === 6 ? undefined : ('shifted' as const), shiftX: 90, shiftY: -50 },
    ],
  };
}

/**
 * 27 Bonus Quizzes (9 formats x 3 each), zero consecutive bonuses, spaced every 2-3 odd emoji rounds:
 * - EASY (Q01-Q18):       12 Std + 6 Bonus (#3, #6, #9, #12, #15, #18)
 * - MEDIUM (Q19-Q36):     11 Std + 7 Bonus (#21, #24, #27, #29, #32, #34, #36)
 * - HARD (Q37-Q54):       11 Std + 7 Bonus (#39, #42, #44, #47, #49, #52, #54)
 * - IMPOSSIBLE (Q55-Q70):  9 Std + 7 Bonus (#57, #59, #61, #63, #65, #67, #70)
 */
const BONUS_FACTORIES: Record<number, (difficulty: DifficultyLevel) => BonusQuizItem> = {
  // ===== EASY BONUSES (6) =====
  3: (difficulty) => ({
    kind: 'bonus', bonusType: 'shuffle_box', id: 3, difficulty, palette: paletteForQuizId(3),
    promptPrefix: 'FIND THE HIDDEN', promptHighlight: '2027 PANDA', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/shuffle/char_panda.png',
    rightHeaderImageSrc: 'project5/bonus/shuffle/box.png',
    hiddenImageSrc: 'project5/bonus/shuffle/char_panda.png',
    boxImageSrc: 'project5/bonus/shuffle/box.png',
    backgroundImageSrc: 'project5/bonus/shuffle/bg.jpg',
    hiddenLabel: '2027 BABY PANDA',
    initialSlot: 1, swaps: SWAPS_A,
    preTimerFrames: P5_PRE_TIMER_FRAMES, timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  6: (difficulty) => ({
    kind: 'bonus', bonusType: 'correct_shadow', id: 6, difficulty, palette: paletteForQuizId(6),
    promptPrefix: 'FIND THE', promptHighlight: 'CORRECT SHADOW', promptSuffix: '',
    correctOptionId: 4, shadowRotationDeg: -5,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    options: [
      { id: 1, imageSrc: 'project5/bonus/shadow/set1_02.png', label: 'Party Horn' },
      { id: 2, imageSrc: 'project5/bonus/shadow/set1_03.png', label: 'Ice Bucket' },
      { id: 3, imageSrc: 'project5/bonus/shadow/set1_04.png', label: 'Party Hat' },
      { id: 4, imageSrc: 'project5/bonus/shadow/set1_01.png', label: 'Times Square Ball', rotationDeg: -5 },
      { id: 5, imageSrc: 'project5/bonus/shadow/set1_05.png', label: 'Midnight Clock' },
      { id: 6, imageSrc: 'project5/bonus/shadow/set1_06.png', label: '2027 Cake' },
      { id: 7, imageSrc: 'project5/bonus/shadow/set1_07.png', label: 'Disco Ball' },
      { id: 8, imageSrc: 'project5/bonus/shadow/set1_08.png', label: 'Star Sunglasses' },
      { id: 9, imageSrc: 'project5/bonus/shadow/set1_09.png', label: 'Lucky Horseshoe' },
    ],
  }),
  9: (difficulty) => ({
    kind: 'bonus', bonusType: 'emoji_math', id: 9, difficulty, palette: paletteForQuizId(9),
    promptPrefix: 'GUESS THE', promptHighlight: 'WORD', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/emoji_math/q1_a.png',
    rightHeaderImageSrc: 'project5/bonus/emoji_math/q1_b.png',
    leftImageSrc: 'project5/bonus/emoji_math/q1_a.png',
    rightImageSrc: 'project5/bonus/emoji_math/q1_b.png',
    resultImageSrc: 'project5/bonus/emoji_math/q1_result.png',
    answerText: 'SNOWBOARD',
    resultScenePreset: 'sky', showHints: false,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  12: (difficulty) => ({
    kind: 'bonus', bonusType: 'zoom_in_mystery', id: 12, difficulty, palette: paletteForQuizId(12),
    promptPrefix: 'WHAT IS', promptHighlight: 'ZOOMED IN?', promptSuffix: '',
    zoomImageSrc: 'project5/bonus/zoom_in/crystal_ball_clue.png',
    revealImageSrc: 'project5/bonus/zoom_in/crystal_ball_answer.png',
    correctOptionId: 2,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    options: [
      { id: 1, label: 'DISCO BALL' },
      { id: 2, label: 'TIMES SQUARE BALL' },
      { id: 3, label: 'DIAMOND RING' },
      { id: 4, label: 'SNOWFLAKE' },
    ],
  }),
  15: (difficulty) => ({
    kind: 'bonus', bonusType: 'spot_imposter', id: 15, difficulty, palette: paletteForQuizId(15),
    promptPrefix: 'SPOT 4', promptHighlight: 'IMPOSTERS', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/imposter/smiley_main.png',
    rightHeaderImageSrc: 'project5/bonus/imposter/smiley_imp1.png',
    rows: 5, cols: 12,
    characterImageSrc: 'project5/bonus/imposter/smiley_main.png',
    imposters: imposterSpots(15, 'smiley', 5, 12),
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  18: (difficulty) => ({
    kind: 'bonus', bonusType: 'spot_differences', id: 18, difficulty, palette: paletteForQuizId(18),
    promptPrefix: 'SPOT', promptHighlight: '3 DIFFERENCES', promptSuffix: '',
    leftImageSrc: 'project5/bonus/spot_diff/spot_1_left.jpg',
    rightImageSrc: 'project5/bonus/spot_diff/spot_1_right.jpg',
    differences: [
      { xPercent: 22.2, yPercent: 34.1, radiusPx: 78, label: 'TV Year Banner' },
      { xPercent: 72.7, yPercent: 27.2, radiusPx: 58, label: 'Wall Clock' },
      { xPercent: 87.2, yPercent: 72.6, radiusPx: 54, label: 'Sofa Party Hat' },
    ],
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),

  // ===== MEDIUM BONUSES (7) =====
  21: (difficulty) => ({
    kind: 'bonus', bonusType: 'memory_check', id: 21, difficulty, palette: paletteForQuizId(21),
    promptPrefix: 'HOW MANY', promptHighlight: '2027 BALLOONS?', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/memory/set1_01.png',
    rightHeaderImageSrc: 'project5/bonus/memory/set1_02.png',
    targetImageSrc: 'project5/bonus/memory/set1_01.png',
    targetLabel: '2027 Balloon', targetCount: 4,
    preTimerFrames: P5_PRE_TIMER_FRAMES, timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    decoyImageSrcs: [
      'project5/bonus/memory/set1_02.png',
      'project5/bonus/memory/set1_03.png',
      'project5/bonus/memory/set1_04.png',
    ],
  }),
  24: (difficulty) => ({
    kind: 'bonus', bonusType: 'mystery_box', id: 24, difficulty, palette: paletteForQuizId(24),
    promptPrefix: 'PICK A', promptHighlight: 'MYSTERY BOX', promptSuffix: '',
    boxImageSrc: 'project5/bonus/mystery/box.png',
    backgroundImageSrc: 'project5/bonus/mystery/bg.jpg',
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    boxes: [
      { slot: 0, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
      { slot: 1, isTrap: true, label: 'EXPIRED 2026!', imageSrc: 'project5/bonus/mystery/trap_calendar.png' },
      { slot: 2, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
    ],
  }),
  // Q27 replaced with Find the Odd Emoji (USA Bomb Pop Popsicle) per user request!
  29: (difficulty) => ({
    kind: 'bonus', bonusType: 'shuffle_box', id: 29, difficulty, palette: paletteForQuizId(29),
    promptPrefix: 'FIND THE HIDDEN', promptHighlight: 'BABY EAGLE', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/shuffle/char_eagle.png',
    rightHeaderImageSrc: 'project5/bonus/shuffle/box.png',
    hiddenImageSrc: 'project5/bonus/shuffle/char_eagle.png',
    boxImageSrc: 'project5/bonus/shuffle/box.png',
    backgroundImageSrc: 'project5/bonus/shuffle/bg.jpg',
    hiddenLabel: 'BABY BALD EAGLE',
    initialSlot: 0, swaps: SWAPS_B,
    preTimerFrames: P5_PRE_TIMER_FRAMES, timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  32: (difficulty) => ({
    kind: 'bonus', bonusType: 'correct_shadow', id: 32, difficulty, palette: paletteForQuizId(32),
    promptPrefix: 'FIND THE', promptHighlight: 'CORRECT SHADOW', promptSuffix: '',
    correctOptionId: 6, shadowRotationDeg: 5,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    options: [
      { id: 1, imageSrc: 'project5/bonus/shadow/set2_02.png', label: 'Moon Rocket' },
      { id: 2, imageSrc: 'project5/bonus/shadow/set2_03.png', label: 'Football Helmet' },
      { id: 3, imageSrc: 'project5/bonus/shadow/set2_04.png', label: 'Pickleball Paddle' },
      { id: 4, imageSrc: 'project5/bonus/shadow/set2_05.png', label: 'Ice Skate' },
      { id: 5, imageSrc: 'project5/bonus/shadow/set2_06.png', label: 'Baseball Mitt' },
      { id: 6, imageSrc: 'project5/bonus/shadow/set2_01.png', label: 'Soccer Trophy', rotationDeg: 5 },
      { id: 7, imageSrc: 'project5/bonus/shadow/set2_07.png', label: 'Game Controller' },
      { id: 8, imageSrc: 'project5/bonus/shadow/set2_08.png', label: 'Cowboy Boot' },
      { id: 9, imageSrc: 'project5/bonus/shadow/set2_09.png', label: 'Lunar Lander' },
    ],
  }),
  34: (difficulty) => ({
    kind: 'bonus', bonusType: 'emoji_math', id: 34, difficulty, palette: paletteForQuizId(34),
    promptPrefix: 'GUESS THE', promptHighlight: 'WORD', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/emoji_math/q2_a.png',
    rightHeaderImageSrc: 'project5/bonus/emoji_math/q2_b.png',
    leftImageSrc: 'project5/bonus/emoji_math/q2_a.png',
    rightImageSrc: 'project5/bonus/emoji_math/q2_b.png',
    resultImageSrc: 'project5/bonus/emoji_math/q2_result.png',
    answerText: 'STARLIGHT',
    resultScenePreset: 'hero_midnight', showHints: false,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  36: (difficulty) => ({
    kind: 'bonus', bonusType: 'zoom_in_mystery', id: 36, difficulty, palette: paletteForQuizId(36),
    promptPrefix: 'WHAT IS', promptHighlight: 'ZOOMED IN?', promptSuffix: '',
    zoomImageSrc: 'project5/bonus/zoom_in/liberty_clue.png',
    revealImageSrc: 'project5/bonus/zoom_in/liberty_answer.png',
    correctOptionId: 1,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    options: [
      { id: 1, label: 'STATUE OF LIBERTY' },
      { id: 2, label: 'LIBERTY BELL' },
      { id: 3, label: 'MOUNT RUSHMORE' },
      { id: 4, label: 'GOLDEN GATE BRIDGE' },
    ],
  }),

  // ===== HARD BONUSES (7) =====
  39: (difficulty) => ({
    kind: 'bonus', bonusType: 'spot_imposter', id: 39, difficulty, palette: paletteForQuizId(39),
    promptPrefix: 'SPOT 4', promptHighlight: 'IMPOSTERS', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/imposter/soccer_main.png',
    rightHeaderImageSrc: 'project5/bonus/imposter/soccer_imp1.png',
    rows: 6, cols: 14,
    characterImageSrc: 'project5/bonus/imposter/soccer_main.png',
    imposters: imposterSpots(39, 'soccer', 6, 14),
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  42: (difficulty) => ({
    kind: 'bonus', bonusType: 'spot_differences', id: 42, difficulty, palette: paletteForQuizId(42),
    promptPrefix: 'SPOT', promptHighlight: '3 DIFFERENCES', promptSuffix: '',
    leftImageSrc: 'project5/bonus/spot_diff/spot_2_left.jpg',
    rightImageSrc: 'project5/bonus/spot_diff/spot_2_right.jpg',
    differences: [
      { xPercent: 48.6, yPercent: 22.5, radiusPx: 88, label: 'Marquee Color' },
      { xPercent: 83.8, yPercent: 58.5, radiusPx: 68, label: 'Popcorn Bucket' },
      { xPercent: 6.1, yPercent: 56.0, radiusPx: 68, label: 'Missing Trophy' },
    ],
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  44: (difficulty) => ({
    kind: 'bonus', bonusType: 'memory_check', id: 44, difficulty, palette: paletteForQuizId(44),
    promptPrefix: 'HOW MANY', promptHighlight: 'CONTROLLERS?', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/memory/set2_01.png',
    rightHeaderImageSrc: 'project5/bonus/memory/set2_02.png',
    targetImageSrc: 'project5/bonus/memory/set2_01.png',
    targetLabel: 'Controller', targetCount: 5,
    preTimerFrames: P5_PRE_TIMER_FRAMES, timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    decoyImageSrcs: [
      'project5/bonus/memory/set2_02.png',
      'project5/bonus/memory/set2_03.png',
      'project5/bonus/memory/set2_04.png',
    ],
  }),
  47: (difficulty) => ({
    kind: 'bonus', bonusType: 'mystery_box', id: 47, difficulty, palette: paletteForQuizId(47),
    promptPrefix: 'PICK A', promptHighlight: 'MYSTERY BOX', promptSuffix: '',
    boxImageSrc: 'project5/bonus/mystery/box.png',
    backgroundImageSrc: 'project5/bonus/mystery/bg.jpg',
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    boxes: [
      { slot: 0, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
      { slot: 1, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
      { slot: 2, isTrap: true, label: 'DUD ROCKET!', imageSrc: 'project5/bonus/mystery/trap_firework.png' },
    ],
  }),
  49: (difficulty) => ({
    kind: 'bonus', bonusType: 'puzzle_pieces', id: 49, difficulty, palette: paletteForQuizId(49),
    promptPrefix: 'FIND THE', promptHighlight: 'CORRECT', promptSuffix: 'PIECES',
    imageSrc: 'project5/bonus/puzzle/puzzle_2.jpg',
    ...makePuzzleCutouts([1, 4, 5]),
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  52: (difficulty) => ({
    kind: 'bonus', bonusType: 'shuffle_box', id: 52, difficulty, palette: paletteForQuizId(52),
    promptPrefix: 'FIND THE HIDDEN', promptHighlight: 'SPACE PUPPY', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/shuffle/char_puppy.png',
    rightHeaderImageSrc: 'project5/bonus/shuffle/box.png',
    hiddenImageSrc: 'project5/bonus/shuffle/char_puppy.png',
    boxImageSrc: 'project5/bonus/shuffle/box.png',
    backgroundImageSrc: 'project5/bonus/shuffle/bg.jpg',
    hiddenLabel: 'ASTRONAUT PUPPY',
    initialSlot: 2, swaps: SWAPS_C,
    preTimerFrames: P5_PRE_TIMER_FRAMES, timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  54: (difficulty) => ({
    kind: 'bonus', bonusType: 'correct_shadow', id: 54, difficulty, palette: paletteForQuizId(54),
    promptPrefix: 'FIND THE', promptHighlight: 'CORRECT SHADOW', promptSuffix: '',
    correctOptionId: 8, shadowRotationDeg: -4,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    options: [
      { id: 1, imageSrc: 'project5/bonus/shadow/set3_02.png', label: 'Liberty Bell' },
      { id: 2, imageSrc: 'project5/bonus/shadow/set3_03.png', label: 'Bald Eagle' },
      { id: 3, imageSrc: 'project5/bonus/shadow/set3_04.png', label: 'Greek Helmet' },
      { id: 4, imageSrc: 'project5/bonus/shadow/set3_05.png', label: 'Tumbler Cup' },
      { id: 5, imageSrc: 'project5/bonus/shadow/set3_06.png', label: 'Swirl Frappe' },
      { id: 6, imageSrc: 'project5/bonus/shadow/set3_07.png', label: 'Sheriff Hat' },
      { id: 7, imageSrc: 'project5/bonus/shadow/set3_08.png', label: 'Convertible Car' },
      { id: 8, imageSrc: 'project5/bonus/shadow/set3_01.png', label: 'Statue of Liberty', rotationDeg: -4 },
      { id: 9, imageSrc: 'project5/bonus/shadow/set3_09.png', label: 'AI Robot' },
    ],
  }),

  // ===== IMPOSSIBLE BONUSES (7) =====
  57: (difficulty) => ({
    kind: 'bonus', bonusType: 'emoji_math', id: 57, difficulty, palette: paletteForQuizId(57),
    promptPrefix: 'GUESS THE', promptHighlight: 'WORD', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/emoji_math/q3_a.png',
    rightHeaderImageSrc: 'project5/bonus/emoji_math/q3_b.png',
    leftImageSrc: 'project5/bonus/emoji_math/q3_a.png',
    rightImageSrc: 'project5/bonus/emoji_math/q3_b.png',
    resultImageSrc: 'project5/bonus/emoji_math/q3_result.png',
    answerText: 'SPACESUIT',
    resultScenePreset: 'hero_cosmic', showHints: false,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  59: (difficulty) => ({
    kind: 'bonus', bonusType: 'zoom_in_mystery', id: 59, difficulty, palette: paletteForQuizId(59),
    promptPrefix: 'WHAT IS', promptHighlight: 'ZOOMED IN?', promptSuffix: '',
    zoomImageSrc: 'project5/bonus/zoom_in/pickleball_clue.png',
    revealImageSrc: 'project5/bonus/zoom_in/pickleball_answer.png',
    correctOptionId: 3,
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    options: [
      { id: 1, label: 'SWISS CHEESE' },
      { id: 2, label: 'GOLF BALL' },
      { id: 3, label: 'PICKLEBALL' },
      { id: 4, label: 'WAFFLE' },
    ],
  }),
  61: (difficulty) => ({
    kind: 'bonus', bonusType: 'spot_imposter', id: 61, difficulty, palette: paletteForQuizId(61),
    promptPrefix: 'SPOT 4', promptHighlight: 'IMPOSTERS', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/imposter/helmet_main.png',
    rightHeaderImageSrc: 'project5/bonus/imposter/helmet_imp1.png',
    rows: 7, cols: 16,
    characterImageSrc: 'project5/bonus/imposter/helmet_main.png',
    imposters: imposterSpots(61, 'helmet', 7, 16),
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  63: (difficulty) => ({
    kind: 'bonus', bonusType: 'spot_differences', id: 63, difficulty, palette: paletteForQuizId(63),
    promptPrefix: 'SPOT', promptHighlight: '3 DIFFERENCES', promptSuffix: '',
    leftImageSrc: 'project5/bonus/spot_diff/spot_3_left.jpg',
    rightImageSrc: 'project5/bonus/spot_diff/spot_3_right.jpg',
    differences: [
      { xPercent: 30.6, yPercent: 74.6, radiusPx: 92, label: 'Sports Car Color' },
      { xPercent: 89.7, yPercent: 34.4, radiusPx: 74, label: 'Missing Flamingo' },
      { xPercent: 89.2, yPercent: 84.6, radiusPx: 66, label: '#27 vs #26 Banner' },
    ],
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
  65: (difficulty) => ({
    kind: 'bonus', bonusType: 'memory_check', id: 65, difficulty, palette: paletteForQuizId(65),
    promptPrefix: 'HOW MANY', promptHighlight: 'ROCKETS?', promptSuffix: '',
    leftHeaderImageSrc: 'project5/bonus/memory/set3_01.png',
    rightHeaderImageSrc: 'project5/bonus/memory/set3_02.png',
    targetImageSrc: 'project5/bonus/memory/set3_01.png',
    targetLabel: 'Moon Rocket', targetCount: 6,
    preTimerFrames: P5_PRE_TIMER_FRAMES, timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    decoyImageSrcs: [
      'project5/bonus/memory/set3_02.png',
      'project5/bonus/memory/set3_03.png',
      'project5/bonus/memory/set3_04.png',
    ],
  }),
  67: (difficulty) => ({
    kind: 'bonus', bonusType: 'mystery_box', id: 67, difficulty, palette: paletteForQuizId(67),
    promptPrefix: 'PICK A', promptHighlight: 'MYSTERY BOX', promptSuffix: '',
    boxImageSrc: 'project5/bonus/mystery/box.png',
    backgroundImageSrc: 'project5/bonus/mystery/bg.jpg',
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
    boxes: [
      { slot: 0, isTrap: true, label: '6:00 AM ALARM!', imageSrc: 'project5/bonus/mystery/trap_alarm.png' },
      { slot: 1, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
      { slot: 2, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
    ],
  }),
  70: (difficulty) => ({
    kind: 'bonus', bonusType: 'puzzle_pieces', id: 70, difficulty, palette: paletteForQuizId(70),
    promptPrefix: 'FIND THE', promptHighlight: 'CORRECT', promptSuffix: 'PIECES',
    imageSrc: 'project5/bonus/puzzle/puzzle_3.jpg',
    cutouts: [
      { index: 0, x: 205, y: 25, size: 135, tabs: { top: 0, right: 1, bottom: -1, left: 0 } as const, correctPieceId: 2 },
      { index: 1, x: 165, y: 365, size: 140, tabs: { top: -1, right: 1, bottom: 0, left: 1 } as const, correctPieceId: 3 },
      { index: 2, x: 430, y: 385, size: 140, tabs: { top: 1, right: 0, bottom: 1, left: -1 } as const, correctPieceId: 6 },
    ],
    pieces: [
      { id: 1, cutoutIndex: 0, tabs: { top: 0, right: 1, bottom: -1, left: 0 } as const, isCorrect: false, decoyVariant: 'tinted' as const },
      { id: 2, cutoutIndex: 0, tabs: { top: 0, right: 1, bottom: -1, left: 0 } as const, isCorrect: true },
      { id: 3, cutoutIndex: 1, tabs: { top: -1, right: 1, bottom: 0, left: 1 } as const, isCorrect: true },
      { id: 4, cutoutIndex: 1, tabs: { top: -1, right: 1, bottom: 0, left: 1 } as const, isCorrect: false, decoyVariant: 'flipped' as const },
      { id: 5, cutoutIndex: 2, tabs: { top: 1, right: 0, bottom: 1, left: -1 } as const, isCorrect: false, decoyVariant: 'shifted' as const, shiftX: 110, shiftY: -75 },
      { id: 6, cutoutIndex: 2, tabs: { top: 1, right: 0, bottom: 1, left: -1 } as const, isCorrect: true },
    ],
    timerFrames: P5_TIMER_FRAMES, revealFrames: P5_REVEAL_FRAMES,
    voiceCuePrefix: 'P5_Q', chromeVariant: 'project5',
  }),
};

function difficultyForId(id: number): DifficultyLevel {
  if (id <= 18) return 'easy';
  if (id <= 36) return 'medium';
  if (id <= 54) return 'hard';
  return 'impossible';
}

function buildProject5Quizzes70(): AnyQuizItem[] {
  const stdQueues: Record<DifficultyLevel, StandardEntry[]> = {
    easy: [...EASY_STD],
    medium: [...MEDIUM_STD],
    hard: [...HARD_STD],
    impossible: [...IMPOSSIBLE_STD],
  };
  const out: AnyQuizItem[] = [];
  for (let id = 1; id <= 70; id++) {
    const diff = difficultyForId(id);
    const padId = String(id).padStart(2, '0');
    const startCue = getVoiceCue(`P5_Q${padId}_START`);
    const revCue = getVoiceCue(`P5_Q${padId}_REV`);
    const safeRevealFrames = Math.max(
      P5_REVEAL_FRAMES,
      revCue ? revCue.durationFrames + 22 : P5_REVEAL_FRAMES
    );
    if (BONUS_FACTORIES[id]) {
      const bq = BONUS_FACTORIES[id](diff);
      const revealFrames = Math.max(bq.revealFrames ?? P5_REVEAL_FRAMES, safeRevealFrames);
      if (bq.bonusType === 'memory_check' && startCue) {
        out.push({
          ...bq,
          preTimerFrames: Math.max(bq.preTimerFrames ?? P5_PRE_TIMER_FRAMES, startCue.durationFrames + 22),
          revealFrames,
        });
      } else {
        out.push({ ...bq, revealFrames });
      }
    } else {
      const next = stdQueues[diff].shift();
      if (!next) {
        throw new Error(`Ran out of Project 5 standard icons for tier ${diff} at quiz #${id}`);
      }
      const q = makeOddEmoji(id, diff, next);
      out.push({ ...q, revealFrames: Math.max(q.revealFrames ?? P5_REVEAL_FRAMES, safeRevealFrames) });
    }
  }
  return out;
}

export const PROJECT5_QUIZZES_70: AnyQuizItem[] = buildProject5Quizzes70();
export const PROJECT5_EASY_QUIZZES = PROJECT5_QUIZZES_70.filter((q) => q.difficulty === 'easy');
export const PROJECT5_MEDIUM_QUIZZES = PROJECT5_QUIZZES_70.filter((q) => q.difficulty === 'medium');
export const PROJECT5_HARD_QUIZZES = PROJECT5_QUIZZES_70.filter((q) => q.difficulty === 'hard');
export const PROJECT5_IMPOSSIBLE_QUIZZES = PROJECT5_QUIZZES_70.filter((q) => q.difficulty === 'impossible');
export const PROJECT5_BONUS_QUIZZES_27: BonusQuizItem[] = PROJECT5_QUIZZES_70.filter(
  (q): q is BonusQuizItem => q.kind === 'bonus'
);
