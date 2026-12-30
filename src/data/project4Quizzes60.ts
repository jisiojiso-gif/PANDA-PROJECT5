import {
  AnyQuizItem,
  BonusQuizItem,
  BoxSlotIndex,
  DIFFICULTY_GRIDS,
  DifficultyLevel,
  PaletteKey,
  QuizItem,
} from '../types';

interface StandardOddEmojiEntry {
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

const P4_TIMER_FRAMES = 780; // 13.00s exact @ 60fps
const P4_REVEAL_FRAMES = 270; // 4.50s exact @ 60fps
const P4_PRE_TIMER_FRAMES = 300; // 5.00s peek/memorize window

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

/**
 * 42 Unique "Find the Odd Emoji" standard rounds from `Find the Odd Emoji/Project 4/icon/`
 * paired with 18 Bonus Quizzes (9 types x 2 each) = 60 Total:
 * - Easy       (Q01-Q12):  9 Standard (12x5) + 3 Bonus (#04, #08, #12)
 * - Medium     (Q13-Q30): 13 Standard (14x6) + 5 Bonus (#16, #20, #24, #27, #30)
 * - Hard       (Q31-Q48): 12 Standard (16x7) + 6 Bonus (#33, #36, #39, #42, #45, #48)
 * - Impossible (Q49-Q60):  8 Standard (18x8) + 4 Bonus (#51, #54, #57, #60)
 */
const EASY_EMOJIS: StandardOddEmojiEntry[] = [
  { iconNum: 1, label: 'Cheeseburger', oddRow: 2, oddCol: 8 },
  { iconNum: 2, label: 'Glazed Donut', oddRow: 1, oddCol: 3 },
  { iconNum: 3, label: 'Pepperoni Pizza', oddRow: 3, oddCol: 9 },
  { iconNum: 4, label: 'French Fries', oddRow: 1, oddCol: 10 },
  { iconNum: 5, label: 'Hot Dog', oddRow: 3, oddCol: 2 },
  { iconNum: 6, label: 'Ice Cream Cone', oddRow: 2, oddCol: 5 },
  { iconNum: 7, label: 'Golden Retriever', oddRow: 4, oddCol: 7 },
  { iconNum: 9, label: 'School Bus', oddRow: 0, oddCol: 9 },
  { iconNum: 10, label: 'Fire Truck', oddRow: 3, oddCol: 4 },
];

const MEDIUM_EMOJIS: StandardOddEmojiEntry[] = [
  { iconNum: 11, label: 'American Football', oddRow: 2, oddCol: 10 },
  { iconNum: 12, label: 'Rubber Duck', oddRow: 4, oddCol: 3 },
  { iconNum: 13, label: 'Jack-o-Lantern', oddRow: 1, oddCol: 11 },
  { iconNum: 14, label: 'Red Apple', oddRow: 3, oddCol: 4 },
  { iconNum: 15, label: 'Coffee Cup', oddRow: 4, oddCol: 9 },
  { iconNum: 16, label: 'Taco', oddRow: 1, oddCol: 6 },
  { iconNum: 17, label: 'Chocolate Chip Cookie', oddRow: 4, oddCol: 11 },
  { iconNum: 18, label: 'Milkshake', oddRow: 2, oddCol: 2 },
  { iconNum: 19, label: 'Popcorn Bucket', oddRow: 3, oddCol: 12 },
  { iconNum: 20, label: "S'mores", oddRow: 1, oddCol: 8 },
  { iconNum: 21, label: 'Game Boy', oddRow: 4, oddCol: 5 },
  { iconNum: 22, label: 'Tamagotchi', oddRow: 2, oddCol: 9 },
  { iconNum: 23, label: "Rubik's Cube", oddRow: 4, oddCol: 2 },
];

const HARD_EMOJIS: StandardOddEmojiEntry[] = [
  { iconNum: 24, label: 'Polaroid Camera', oddRow: 4, oddCol: 11 },
  { iconNum: 25, label: 'Retro Walkman', oddRow: 2, oddCol: 4 },
  { iconNum: 26, label: 'French Bulldog', oddRow: 5, oddCol: 13 },
  { iconNum: 27, label: 'Bald Eagle', oddRow: 1, oddCol: 12 },
  { iconNum: 28, label: 'Red Panda', oddRow: 4, oddCol: 3 },
  { iconNum: 30, label: 'Sea Turtle', oddRow: 2, oddCol: 10 },
  { iconNum: 32, label: 'Baseball & Bat', oddRow: 5, oddCol: 6 },
  { iconNum: 33, label: 'Police Car', oddRow: 1, oddCol: 13 },
  { iconNum: 34, label: 'Cowboy Hat', oddRow: 4, oddCol: 8 },
  { iconNum: 35, label: 'Backpack', oddRow: 2, oddCol: 2 },
  { iconNum: 36, label: 'Chicken Nugget', oddRow: 5, oddCol: 11 },
  { iconNum: 38, label: 'Mac & Cheese', oddRow: 1, oddCol: 5 },
];

const IMPOSSIBLE_EMOJIS: StandardOddEmojiEntry[] = [
  { iconNum: 40, label: 'Oreo Cookie', oddRow: 5, oddCol: 13 },
  { iconNum: 41, label: 'VHS Tape', oddRow: 2, oddCol: 4 },
  { iconNum: 48, label: 'Honeybee', oddRow: 6, oddCol: 11 },
  { iconNum: 43, label: 'Cassette Tape', oddRow: 1, oddCol: 15 },
  { iconNum: 50, label: 'Raccoon', oddRow: 5, oddCol: 3 },
  { iconNum: 53, label: 'Space Rocket', oddRow: 3, oddCol: 14 },
  { iconNum: 52, label: 'Jeep Off-Roader', oddRow: 6, oddCol: 6 },
  { iconNum: 55, label: 'High-Top Sneakers', oddRow: 2, oddCol: 12 },
];

function makeOddEmojiQuiz(
  id: number,
  difficulty: DifficultyLevel,
  entry: StandardOddEmojiEntry
): QuizItem {
  const padIcon = String(entry.iconNum).padStart(2, '0');
  const grid = DIFFICULTY_GRIDS[difficulty];
  // Ensure oddRow/oddCol stay safely within grid bounds
  const oddRow = Math.min(entry.oddRow, grid.rows - 1);
  const oddCol = Math.min(entry.oddCol, grid.cols - 1);

  return {
    kind: 'standard',
    id,
    difficulty,
    palette: paletteForQuizId(id),
    promptPrefix: 'FIND THE',
    promptHighlight: 'ODD EMOJI',
    promptSuffix: '',
    mainImageSrc: `project4/icons/icon_${padIcon}_main.png`,
    oddImageSrc: `project4/icons/icon_${padIcon}_odd.png`,
    animalLabel: entry.label,
    oddRow,
    oddCol,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  };
}

/**
 * 18 Bonus Quizzes (exactly 2 of each of the 9 Bonus Quiz formats, non-consecutive):
 * 1. Shuffle Box        (#04, #36)
 * 2. Correct Shadow     (#08, #39)
 * 3. Zoom In Mystery    (#12, #42)
 * 4. Emoji Math         (#16, #45)
 * 5. Spot Imposter      (#20, #48)
 * 6. Spot 3 Differences (#24, #51)
 * 7. Memory Check       (#27, #54)
 * 8. Mystery Box        (#30, #57)
 * 9. Puzzle Pieces      (#33, #60)
 */
export const PROJECT4_BONUS_QUIZZES_BY_ID: Record<number, BonusQuizItem> = {
  // #04 (Easy) — Shuffle Box 1/2: Baby Raccoon
  4: {
    kind: 'bonus',
    bonusType: 'shuffle_box',
    id: 4,
    difficulty: 'easy',
    palette: paletteForQuizId(4),
    promptPrefix: 'FIND THE HIDDEN',
    promptHighlight: 'RACCOON',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/shuffle/char_raccoon.png',
    rightHeaderImageSrc: 'project4/bonus/shuffle/box.png',
    hiddenImageSrc: 'project4/bonus/shuffle/char_raccoon.png',
    boxImageSrc: 'project4/bonus/shuffle/box.png',
    backgroundImageSrc: 'project4/bonus/shuffle/shuffle_bg.jpg',
    hiddenLabel: 'BABY RACCOON',
    initialSlot: 1,
    swaps: SWAPS_A,
    preTimerFrames: P4_PRE_TIMER_FRAMES,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #08 (Easy) — Correct Shadow 1/2: Golden Retriever (9 USA animals)
  8: {
    kind: 'bonus',
    bonusType: 'correct_shadow',
    id: 8,
    difficulty: 'easy',
    palette: paletteForQuizId(8),
    promptPrefix: 'FIND THE',
    promptHighlight: 'CORRECT SHADOW',
    promptSuffix: '',
    correctOptionId: 4,
    shadowRotationDeg: -5,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    options: [
      { id: 1, imageSrc: 'project4/bonus/shadow/animals_02_french_bulldog.png', label: 'French Bulldog' },
      { id: 2, imageSrc: 'project4/bonus/shadow/animals_03_corgi.png', label: 'Corgi' },
      { id: 3, imageSrc: 'project4/bonus/shadow/animals_04_tabby_cat.png', label: 'Tabby Cat' },
      { id: 4, imageSrc: 'project4/bonus/shadow/animals_01_golden_retriever.png', label: 'Golden Retriever', rotationDeg: -5 },
      { id: 5, imageSrc: 'project4/bonus/shadow/animals_05_bald_eagle.png', label: 'Bald Eagle' },
      { id: 6, imageSrc: 'project4/bonus/shadow/animals_06_grizzly_bear.png', label: 'Grizzly Bear' },
      { id: 7, imageSrc: 'project4/bonus/shadow/animals_07_red_panda.png', label: 'Red Panda' },
      { id: 8, imageSrc: 'project4/bonus/shadow/animals_08_sea_turtle.png', label: 'Sea Turtle' },
      { id: 9, imageSrc: 'project4/bonus/shadow/animals_09_pink_flamingo.png', label: 'Pink Flamingo' },
    ],
  },

  // #12 (Easy) — Zoom In Mystery 1/2: Basketball
  12: {
    kind: 'bonus',
    bonusType: 'zoom_in_mystery',
    id: 12,
    difficulty: 'easy',
    palette: paletteForQuizId(12),
    promptPrefix: 'WHAT IS',
    promptHighlight: 'ZOOMED IN?',
    promptSuffix: '',
    zoomImageSrc: 'project4/bonus/zoom_in/basketball_clue.png',
    revealImageSrc: 'project4/bonus/zoom_in/basketball_answer.png',
    correctOptionId: 2,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    options: [
      { id: 1, label: 'SOCCER BALL' },
      { id: 2, label: 'BASKETBALL' },
      { id: 3, label: 'VOLLEYBALL' },
      { id: 4, label: 'TENNIS BALL' },
    ],
  },

  // #16 (Medium) — Emoji Math 1/2: CORN + DOG = CORN DOG
  16: {
    kind: 'bonus',
    bonusType: 'emoji_math',
    id: 16,
    difficulty: 'medium',
    palette: paletteForQuizId(16),
    promptPrefix: 'GUESS THE',
    promptHighlight: 'WORD',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/emoji_math/q1_01_corn.png',
    rightHeaderImageSrc: 'project4/bonus/emoji_math/q1_02_dog.png',
    leftImageSrc: 'project4/bonus/emoji_math/q1_01_corn.png',
    rightImageSrc: 'project4/bonus/emoji_math/q1_02_dog.png',
    resultImageSrc: 'project4/bonus/emoji_math/q1_03_corn_dog.png',
    answerText: 'CORN DOG',
    resultScenePreset: 'sunny_diner',
    showHints: false,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #20 (Medium) — Spot the Imposter 1/2: Cheeseburger (14x6 grid)
  20: {
    kind: 'bonus',
    bonusType: 'spot_imposter',
    id: 20,
    difficulty: 'medium',
    palette: paletteForQuizId(20),
    promptPrefix: 'SPOT 4',
    promptHighlight: 'IMPOSTERS',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/imposter/cheeseburger_main.png',
    rightHeaderImageSrc: 'project4/bonus/imposter/cheeseburger_imp1.png',
    rows: 6,
    cols: 14,
    characterImageSrc: 'project4/bonus/imposter/cheeseburger_main.png',
    imposters: [
      { row: 1, col: 3, imposterImageSrc: 'project4/bonus/imposter/cheeseburger_imp1.png', label: 'Sunglasses' },
      { row: 2, col: 10, imposterImageSrc: 'project4/bonus/imposter/cheeseburger_imp2.png', label: 'Chef Hat' },
      { row: 4, col: 2, imposterImageSrc: 'project4/bonus/imposter/cheeseburger_imp3.png', label: 'Pirate' },
      { row: 4, col: 11, imposterImageSrc: 'project4/bonus/imposter/cheeseburger_imp4.png', label: 'Purple Bun' },
    ],
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #24 (Medium) — Spot 3 Differences 1/2: Classic American Diner
  24: {
    kind: 'bonus',
    bonusType: 'spot_differences',
    id: 24,
    difficulty: 'medium',
    palette: paletteForQuizId(24),
    promptPrefix: 'SPOT',
    promptHighlight: '3 DIFFERENCES',
    promptSuffix: '',
    leftImageSrc: 'project4/bonus/spot_diff/diner_left.jpg',
    rightImageSrc: 'project4/bonus/spot_diff/diner_right.jpg',
    differences: [
      { xPercent: 76.5, yPercent: 20.0, radiusPx: 64, label: 'Wall Clock' },
      { xPercent: 74.2, yPercent: 39.0, radiusPx: 48, label: 'Milkshake Cherry' },
      { xPercent: 36.2, yPercent: 64.0, radiusPx: 58, label: 'Ketchup vs Mustard' },
    ],
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #27 (Medium) — Memory Check 1/2: Popcorn Bucket
  27: {
    kind: 'bonus',
    bonusType: 'memory_check',
    id: 27,
    difficulty: 'medium',
    palette: paletteForQuizId(27),
    promptPrefix: 'HOW MANY',
    promptHighlight: 'POPCORN?',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/memory/popcorn.png',
    rightHeaderImageSrc: 'project4/bonus/memory/donut.png',
    targetImageSrc: 'project4/bonus/memory/popcorn.png',
    targetLabel: 'Popcorn',
    targetCount: 4,
    preTimerFrames: P4_PRE_TIMER_FRAMES,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    decoyImageSrcs: [
      'project4/bonus/memory/donut.png',
      'project4/bonus/memory/cookie.png',
      'project4/bonus/memory/ice_cream.png',
    ],
  },

  // #30 (Medium) — Mystery Box 1/2
  30: {
    kind: 'bonus',
    bonusType: 'mystery_box',
    id: 30,
    difficulty: 'medium',
    palette: paletteForQuizId(30),
    promptPrefix: 'PICK A',
    promptHighlight: 'MYSTERY BOX',
    promptSuffix: '',
    boxImageSrc: 'project4/bonus/mystery/mystery_box.png',
    backgroundImageSrc: 'project4/bonus/mystery/mystery_bg.jpg',
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    boxes: [
      { slot: 0, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
      { slot: 1, isTrap: true, label: 'TRAP!', imageSrc: 'project4/bonus/mystery/trap_skull.png' },
      { slot: 2, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
    ],
  },

  // #33 (Hard) — Find the Correct Pieces 1/2: Yellowstone Forest
  33: {
    kind: 'bonus',
    bonusType: 'puzzle_pieces',
    id: 33,
    difficulty: 'hard',
    palette: paletteForQuizId(33),
    promptPrefix: 'FIND THE',
    promptHighlight: 'CORRECT',
    promptSuffix: 'PIECES',
    imageSrc: 'project4/bonus/puzzle/puzzle_1.jpg',
    cutouts: [
      {
        index: 0,
        x: 205,
        y: 25,
        size: 130,
        tabs: { top: 0, right: 1, bottom: -1, left: 0 },
        correctPieceId: 2,
      },
      {
        index: 1,
        x: 165,
        y: 365,
        size: 135,
        tabs: { top: -1, right: 1, bottom: 0, left: 1 },
        correctPieceId: 4,
      },
      {
        index: 2,
        x: 385,
        y: 405,
        size: 135,
        tabs: { top: 1, right: 0, bottom: 1, left: -1 },
        correctPieceId: 6,
      },
    ],
    pieces: [
      {
        id: 1,
        cutoutIndex: 0,
        tabs: { top: 0, right: 1, bottom: -1, left: 0 },
        isCorrect: false,
        decoyVariant: 'tinted',
      },
      {
        id: 2,
        cutoutIndex: 0,
        tabs: { top: 0, right: 1, bottom: -1, left: 0 },
        isCorrect: true,
      },
      {
        id: 3,
        cutoutIndex: 1,
        tabs: { top: -1, right: 1, bottom: 0, left: 1 },
        isCorrect: false,
        decoyVariant: 'flipped',
      },
      {
        id: 4,
        cutoutIndex: 1,
        tabs: { top: -1, right: 1, bottom: 0, left: 1 },
        isCorrect: true,
      },
      {
        id: 5,
        cutoutIndex: 2,
        tabs: { top: 1, right: 0, bottom: 1, left: -1 },
        isCorrect: false,
        decoyVariant: 'shifted',
        shiftX: 95,
        shiftY: -55,
      },
      {
        id: 6,
        cutoutIndex: 2,
        tabs: { top: 1, right: 0, bottom: 1, left: -1 },
        isCorrect: true,
      },
    ],
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #36 (Hard) — Shuffle Box 2/2: Baby Grizzly Bear
  36: {
    kind: 'bonus',
    bonusType: 'shuffle_box',
    id: 36,
    difficulty: 'hard',
    palette: paletteForQuizId(36),
    promptPrefix: 'FIND THE HIDDEN',
    promptHighlight: 'GRIZZLY BEAR',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/shuffle/char_bear.png',
    rightHeaderImageSrc: 'project4/bonus/shuffle/box.png',
    hiddenImageSrc: 'project4/bonus/shuffle/char_bear.png',
    boxImageSrc: 'project4/bonus/shuffle/box.png',
    backgroundImageSrc: 'project4/bonus/shuffle/shuffle_bg.jpg',
    hiddenLabel: 'GRIZZLY BEAR',
    initialSlot: 0,
    swaps: SWAPS_B,
    preTimerFrames: P4_PRE_TIMER_FRAMES,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #39 (Hard) — Correct Shadow 2/2: Statue of Liberty (9 American icons)
  39: {
    kind: 'bonus',
    bonusType: 'correct_shadow',
    id: 39,
    difficulty: 'hard',
    palette: paletteForQuizId(39),
    promptPrefix: 'FIND THE',
    promptHighlight: 'CORRECT SHADOW',
    promptSuffix: '',
    correctOptionId: 6,
    shadowRotationDeg: 5,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    options: [
      { id: 1, imageSrc: 'project4/bonus/shadow/icons_02_cheeseburger.png', label: 'Cheeseburger' },
      { id: 2, imageSrc: 'project4/bonus/shadow/icons_03_gameboy.png', label: 'Game Boy' },
      { id: 3, imageSrc: 'project4/bonus/shadow/icons_04_cowboy_hat.png', label: 'Cowboy Hat' },
      { id: 4, imageSrc: 'project4/bonus/shadow/icons_05_yellow_school_bus.png', label: 'School Bus' },
      { id: 5, imageSrc: 'project4/bonus/shadow/icons_06_space_rocket.png', label: 'Space Rocket' },
      { id: 6, imageSrc: 'project4/bonus/shadow/icons_01_statue_of_liberty.png', label: 'Statue of Liberty', rotationDeg: 5 },
      { id: 7, imageSrc: 'project4/bonus/shadow/icons_07_acoustic_guitar.png', label: 'Acoustic Guitar' },
      { id: 8, imageSrc: 'project4/bonus/shadow/icons_08_ice_cream_cone.png', label: 'Ice Cream Cone' },
      { id: 9, imageSrc: 'project4/bonus/shadow/icons_09_skateboard.png', label: 'Skateboard' },
    ],
  },

  // #42 (Hard) — Zoom In Mystery 2/2: Belgian Waffle
  42: {
    kind: 'bonus',
    bonusType: 'zoom_in_mystery',
    id: 42,
    difficulty: 'hard',
    palette: paletteForQuizId(42),
    promptPrefix: 'WHAT IS',
    promptHighlight: 'ZOOMED IN?',
    promptSuffix: '',
    zoomImageSrc: 'project4/bonus/zoom_in/waffle_clue.png',
    revealImageSrc: 'project4/bonus/zoom_in/waffle_answer.png',
    correctOptionId: 3,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    options: [
      { id: 1, label: 'PANCAKE' },
      { id: 2, label: 'PINEAPPLE' },
      { id: 3, label: 'BELGIAN WAFFLE' },
      { id: 4, label: 'HONEYCOMB' },
    ],
  },

  // #45 (Hard) — Emoji Math 2/2: TREE + HOUSE = TREEHOUSE
  45: {
    kind: 'bonus',
    bonusType: 'emoji_math',
    id: 45,
    difficulty: 'hard',
    palette: paletteForQuizId(45),
    promptPrefix: 'GUESS THE',
    promptHighlight: 'WORD',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/emoji_math/q2_01_tree.png',
    rightHeaderImageSrc: 'project4/bonus/emoji_math/q2_02_house.png',
    leftImageSrc: 'project4/bonus/emoji_math/q2_01_tree.png',
    rightImageSrc: 'project4/bonus/emoji_math/q2_02_house.png',
    resultImageSrc: 'project4/bonus/emoji_math/q2_03_treehouse.png',
    answerText: 'TREEHOUSE',
    resultScenePreset: 'jungle',
    showHints: false,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #48 (Hard) — Spot the Imposter 2/2: 90s Game Boy (16x7 grid)
  48: {
    kind: 'bonus',
    bonusType: 'spot_imposter',
    id: 48,
    difficulty: 'hard',
    palette: paletteForQuizId(48),
    promptPrefix: 'SPOT 4',
    promptHighlight: 'IMPOSTERS',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/imposter/gameboy_main.png',
    rightHeaderImageSrc: 'project4/bonus/imposter/gameboy_imp1.png',
    rows: 7,
    cols: 16,
    characterImageSrc: 'project4/bonus/imposter/gameboy_main.png',
    imposters: [
      { row: 1, col: 4, imposterImageSrc: 'project4/bonus/imposter/gameboy_imp1.png', label: 'Cracked Screen' },
      { row: 2, col: 12, imposterImageSrc: 'project4/bonus/imposter/gameboy_imp2.png', label: 'Red Cap' },
      { row: 5, col: 3, imposterImageSrc: 'project4/bonus/imposter/gameboy_imp3.png', label: 'Pink Buttons' },
      { row: 5, col: 13, imposterImageSrc: 'project4/bonus/imposter/gameboy_imp4.png', label: 'Smiling Screen' },
    ],
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #51 (Impossible) — Spot 3 Differences 2/2: 90s Nostalgia Kids Bedroom
  51: {
    kind: 'bonus',
    bonusType: 'spot_differences',
    id: 51,
    difficulty: 'impossible',
    palette: paletteForQuizId(51),
    promptPrefix: 'SPOT',
    promptHighlight: '3 DIFFERENCES',
    promptSuffix: '',
    leftImageSrc: 'project4/bonus/spot_diff/bedroom_left.jpg',
    rightImageSrc: 'project4/bonus/spot_diff/bedroom_right.jpg',
    differences: [
      { xPercent: 85.9, yPercent: 23.8, radiusPx: 86, label: 'Wall Poster' },
      { xPercent: 69.2, yPercent: 61.0, radiusPx: 88, label: 'Skateboard Color' },
      { xPercent: 61.1, yPercent: 88.2, radiusPx: 80, label: 'Missing Pizza Slice' },
    ],
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },

  // #54 (Impossible) — Memory Check 2/2: Yellow School Bus
  54: {
    kind: 'bonus',
    bonusType: 'memory_check',
    id: 54,
    difficulty: 'impossible',
    palette: paletteForQuizId(54),
    promptPrefix: 'HOW MANY',
    promptHighlight: 'SCHOOL BUSES?',
    promptSuffix: '',
    leftHeaderImageSrc: 'project4/bonus/memory/school_bus.png',
    rightHeaderImageSrc: 'project4/bonus/memory/fire_truck.png',
    targetImageSrc: 'project4/bonus/memory/school_bus.png',
    targetLabel: 'School Bus',
    targetCount: 5,
    preTimerFrames: P4_PRE_TIMER_FRAMES,
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    decoyImageSrcs: [
      'project4/bonus/memory/fire_truck.png',
      'project4/bonus/memory/football.png',
      'project4/bonus/memory/rocket.png',
    ],
  },

  // #57 (Impossible) — Mystery Box 2/2
  57: {
    kind: 'bonus',
    bonusType: 'mystery_box',
    id: 57,
    difficulty: 'impossible',
    palette: paletteForQuizId(57),
    promptPrefix: 'FINAL',
    promptHighlight: 'MYSTERY BOX',
    promptSuffix: '',
    boxImageSrc: 'project4/bonus/mystery/mystery_box.png',
    backgroundImageSrc: 'project4/bonus/mystery/mystery_bg.jpg',
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
    boxes: [
      { slot: 0, isTrap: true, label: 'TRAP!', imageSrc: 'project4/bonus/mystery/trap_skull.png' },
      { slot: 1, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
      { slot: 2, isTrap: false, label: '+1 COIN!', imageSrc: 'assets/golden_coin_hd.png' },
    ],
  },

  // #60 (Impossible) — Find the Correct Pieces 2/2: California Boardwalk
  60: {
    kind: 'bonus',
    bonusType: 'puzzle_pieces',
    id: 60,
    difficulty: 'impossible',
    palette: paletteForQuizId(60),
    promptPrefix: 'FIND THE',
    promptHighlight: 'CORRECT',
    promptSuffix: 'PIECES',
    imageSrc: 'project4/bonus/puzzle/puzzle_2.jpg',
    cutouts: [
      {
        index: 0,
        x: 545,
        y: 95,
        size: 135,
        tabs: { top: 0, right: -1, bottom: 1, left: 0 },
        correctPieceId: 1,
      },
      {
        index: 1,
        x: 745,
        y: 225,
        size: 135,
        tabs: { top: 1, right: 0, bottom: -1, left: 1 },
        correctPieceId: 5,
      },
      {
        index: 2,
        x: 545,
        y: 385,
        size: 140,
        tabs: { top: -1, right: 1, bottom: 0, left: -1 },
        correctPieceId: 3,
      },
    ],
    pieces: [
      {
        id: 1,
        cutoutIndex: 0,
        tabs: { top: 0, right: -1, bottom: 1, left: 0 },
        isCorrect: true,
      },
      {
        id: 2,
        cutoutIndex: 0,
        tabs: { top: 0, right: -1, bottom: 1, left: 0 },
        isCorrect: false,
        decoyVariant: 'shifted',
        shiftX: -95,
        shiftY: 60,
      },
      {
        id: 3,
        cutoutIndex: 2,
        tabs: { top: -1, right: 1, bottom: 0, left: -1 },
        isCorrect: true,
      },
      {
        id: 4,
        cutoutIndex: 1,
        tabs: { top: 1, right: 0, bottom: -1, left: 1 },
        isCorrect: false,
        decoyVariant: 'flipped',
      },
      {
        id: 5,
        cutoutIndex: 1,
        tabs: { top: 1, right: 0, bottom: -1, left: 1 },
        isCorrect: true,
      },
      {
        id: 6,
        cutoutIndex: 2,
        tabs: { top: -1, right: 1, bottom: 0, left: -1 },
        isCorrect: false,
        decoyVariant: 'tinted',
      },
    ],
    timerFrames: P4_TIMER_FRAMES,
    revealFrames: P4_REVEAL_FRAMES,
    voiceCuePrefix: 'P4_Q',
    chromeVariant: 'project4',
  },
};

function buildTierQuizzes(
  startId: number,
  endId: number,
  difficulty: DifficultyLevel,
  entries: StandardOddEmojiEntry[]
): AnyQuizItem[] {
  const out: AnyQuizItem[] = [];
  let ptr = 0;
  for (let id = startId; id <= endId; id++) {
    const bonus = PROJECT4_BONUS_QUIZZES_BY_ID[id];
    if (bonus) {
      out.push(bonus);
    } else {
      const entry = entries[ptr++];
      if (!entry) {
        throw new Error(`Ran out of Project 4 odd emoji entries for slot #${id}`);
      }
      out.push(makeOddEmojiQuiz(id, difficulty, entry));
    }
  }
  if (ptr !== entries.length) {
    throw new Error(
      `Unused Project 4 odd emoji entries in ${difficulty}: ${entries.length - ptr}`
    );
  }
  return out;
}

export const PROJECT4_EASY_QUIZZES: AnyQuizItem[] = buildTierQuizzes(
  1,
  12,
  'easy',
  EASY_EMOJIS
);
export const PROJECT4_MEDIUM_QUIZZES: AnyQuizItem[] = buildTierQuizzes(
  13,
  30,
  'medium',
  MEDIUM_EMOJIS
);
export const PROJECT4_HARD_QUIZZES: AnyQuizItem[] = buildTierQuizzes(
  31,
  48,
  'hard',
  HARD_EMOJIS
);
export const PROJECT4_IMPOSSIBLE_QUIZZES: AnyQuizItem[] = buildTierQuizzes(
  49,
  60,
  'impossible',
  IMPOSSIBLE_EMOJIS
);

export const PROJECT4_QUIZZES_60: AnyQuizItem[] = [
  ...PROJECT4_EASY_QUIZZES,
  ...PROJECT4_MEDIUM_QUIZZES,
  ...PROJECT4_HARD_QUIZZES,
  ...PROJECT4_IMPOSSIBLE_QUIZZES,
];

export const PROJECT4_BONUS_QUIZZES_18: BonusQuizItem[] = Object.keys(
  PROJECT4_BONUS_QUIZZES_BY_ID
)
  .map((k) => Number(k))
  .sort((a, b) => a - b)
  .map((id) => PROJECT4_BONUS_QUIZZES_BY_ID[id]);
