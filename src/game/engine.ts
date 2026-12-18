export const VIEW_WIDTH = 960;
export const VIEW_HEIGHT = 540;

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Platform = Rect & {
  motion?: {
    axis: "x" | "y";
    amplitude: number;
    periodMs: number;
    phase?: number;
  };
};

export type StageDefinition = {
  name: string;
  difficultyLabel?: string;
  worldWidth: number;
  playerStart: { x: number; y: number };
  platforms: Platform[];
  spikes: Rect[];
  goal: Rect;
};

export const PLAYER_SIZE = { width: 28, height: 34 };

export const STAGES: StageDefinition[] = [
  {
    name: "교실 탈출",
    worldWidth: 2920,
    playerStart: { x: 66, y: 406 },
    platforms: [
      { x: 0, y: 440, width: 430, height: 100 },
      { x: 520, y: 440, width: 340, height: 100 },
      { x: 970, y: 440, width: 350, height: 100 },
      { x: 1440, y: 440, width: 370, height: 100 },
      { x: 1940, y: 440, width: 380, height: 100 },
      { x: 2450, y: 440, width: 470, height: 100 },
      { x: 650, y: 356, width: 120, height: 18 },
      { x: 1080, y: 350, width: 126, height: 18 },
      { x: 1550, y: 340, width: 136, height: 18 },
      { x: 2110, y: 350, width: 128, height: 18 },
    ],
    spikes: [
      { x: 300, y: 414, width: 54, height: 26 },
      { x: 682, y: 332, width: 48, height: 24 },
      { x: 1116, y: 326, width: 48, height: 24 },
      { x: 1250, y: 414, width: 48, height: 26 },
      { x: 1579, y: 316, width: 52, height: 24 },
      { x: 2026, y: 414, width: 56, height: 26 },
      { x: 2149, y: 326, width: 48, height: 24 },
      { x: 2580, y: 414, width: 58, height: 26 },
    ],
    goal: { x: 2800, y: 344, width: 54, height: 96 },
  },
  {
    name: "복도 대탈출",
    difficultyLabel: "HARD MODE",
    worldWidth: 2920,
    playerStart: { x: 66, y: 406 },
    platforms: [
      { x: 0, y: 440, width: 240, height: 100 },
      { x: 320, y: 374, width: 38, height: 18 },
      { x: 435, y: 316, width: 30, height: 18, motion: { axis: "x", amplitude: 18, periodMs: 1900 } },
      { x: 548, y: 376, width: 28, height: 18 },
      { x: 662, y: 440, width: 86, height: 100 },
      { x: 785, y: 350, width: 30, height: 18, motion: { axis: "y", amplitude: 12, periodMs: 1800 } },
      { x: 892, y: 300, width: 26, height: 18 },
      { x: 995, y: 368, width: 26, height: 18 },
      { x: 1107, y: 440, width: 78, height: 100 },
      { x: 1227, y: 342, width: 26, height: 18 },
      { x: 1332, y: 286, width: 24, height: 18, motion: { axis: "x", amplitude: 16, periodMs: 1650, phase: 0.5 } },
      { x: 1434, y: 354, width: 24, height: 18 },
      { x: 1545, y: 440, width: 70, height: 100 },
      { x: 1664, y: 334, width: 22, height: 18, motion: { axis: "y", amplitude: 12, periodMs: 1750, phase: 0.7 } },
      { x: 1766, y: 278, width: 22, height: 18 },
      { x: 1867, y: 344, width: 22, height: 18, motion: { axis: "x", amplitude: 18, periodMs: 1500, phase: 1.1 } },
      { x: 1974, y: 440, width: 68, height: 100 },
      { x: 2090, y: 330, width: 22, height: 18 },
      { x: 2190, y: 280, width: 20, height: 18, motion: { axis: "x", amplitude: 18, periodMs: 1350, phase: 0.9 } },
      { x: 2290, y: 350, width: 20, height: 18 },
      { x: 2395, y: 440, width: 70, height: 100 },
      { x: 2510, y: 346, width: 22, height: 18, motion: { axis: "y", amplitude: 12, periodMs: 1450, phase: 0.4 } },
      { x: 2620, y: 440, width: 300, height: 100 },
    ],
    spikes: [
      { x: 264, y: 510, width: 26, height: 20 },
      { x: 756, y: 414, width: 24, height: 26 },
      { x: 1190, y: 414, width: 24, height: 26 },
      { x: 1620, y: 414, width: 24, height: 26 },
      { x: 2048, y: 414, width: 24, height: 26 },
      { x: 2470, y: 414, width: 24, height: 26 },
    ],
    goal: { x: 2800, y: 344, width: 54, height: 96 },
  },
  {
    name: "옥상으로!",
    difficultyLabel: "EXTREME FINAL CHALLENGE",
    worldWidth: 2920,
    playerStart: { x: 66, y: 406 },
    platforms: [
      { x: 0, y: 440, width: 190, height: 100 },
      { x: 270, y: 362, width: 26, height: 18 },
      { x: 370, y: 300, width: 20, height: 18, motion: { axis: "x", amplitude: 12, periodMs: 1900 } },
      { x: 470, y: 368, width: 18, height: 18 },
      { x: 570, y: 310, width: 18, height: 18, motion: { axis: "y", amplitude: 10, periodMs: 1800, phase: 0.5 } },
      { x: 670, y: 374, width: 18, height: 18 },
      { x: 778, y: 440, width: 40, height: 100 },
      { x: 888, y: 344, width: 20, height: 18, motion: { axis: "y", amplitude: 10, periodMs: 1650, phase: 0.8 } },
      { x: 988, y: 282, width: 18, height: 18 },
      { x: 1088, y: 338, width: 18, height: 18, motion: { axis: "x", amplitude: 10, periodMs: 1550, phase: 0.7 } },
      { x: 1188, y: 270, width: 16, height: 18 },
      { x: 1288, y: 330, width: 16, height: 18, motion: { axis: "y", amplitude: 10, periodMs: 1700, phase: 1 } },
      { x: 1394, y: 440, width: 40, height: 100 },
      { x: 1500, y: 338, width: 16, height: 18, motion: { axis: "x", amplitude: 10, periodMs: 1450, phase: 0.6 } },
      { x: 1600, y: 270, width: 16, height: 18 },
      { x: 1700, y: 328, width: 16, height: 18, motion: { axis: "y", amplitude: 10, periodMs: 1550, phase: 0.9 } },
      { x: 1800, y: 252, width: 14, height: 18 },
      { x: 1900, y: 316, width: 14, height: 18, motion: { axis: "x", amplitude: 10, periodMs: 1350, phase: 0.8 } },
      { x: 2000, y: 240, width: 14, height: 18 },
      { x: 2106, y: 440, width: 36, height: 100 },
      { x: 2212, y: 344, width: 14, height: 18, motion: { axis: "y", amplitude: 10, periodMs: 1400, phase: 0.6 } },
      { x: 2312, y: 270, width: 14, height: 18 },
      { x: 2412, y: 330, width: 14, height: 18, motion: { axis: "x", amplitude: 10, periodMs: 1250, phase: 0.9 } },
      { x: 2512, y: 246, width: 12, height: 18 },
      { x: 2610, y: 320, width: 12, height: 18, motion: { axis: "x", amplitude: 18, periodMs: 2600 } },
    ],
    spikes: [
      { x: 160, y: 414, width: 22, height: 26 },
      { x: 826, y: 414, width: 20, height: 26 },
      { x: 1442, y: 414, width: 20, height: 26 },
      { x: 2150, y: 414, width: 20, height: 26 },
    ],
    goal: { x: 2800, y: 344, width: 54, height: 96 },
  },
];

export const WORLD_WIDTH = STAGES[0]!.worldWidth;
export const PLAYER_START = STAGES[0]!.playerStart;
// Preserve these original exports for any existing consumers of STAGE 1.
export const PLATFORMS = STAGES[0]!.platforms;
export const SPIKES = STAGES[0]!.spikes;
export const GOAL = STAGES[0]!.goal;

const MOVE_SPEED = 268;
const GRAVITY = 1880;
const JUMP_SPEED = 660;
const MAX_FALL_SPEED = 1050;

export type GamePhase = "title" | "playing" | "clear";

export type PlayerState = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  grounded: boolean;
  facing: -1 | 1;
  platformIndex?: number | undefined;
};

export type GameState = {
  phase: GamePhase;
  stageIndex: number;
  player: PlayerState;
  cameraX: number;
  elapsedMs?: number;
};

export type GameInput = {
  left: boolean;
  right: boolean;
  jumpPressed: boolean;
};

export function getPlatformRect(platform: Platform, elapsedMs: number): Rect {
  if (!platform.motion) return platform;
  const { axis, amplitude, periodMs, phase = 0 } = platform.motion;
  const offset = amplitude * Math.sin((elapsedMs / periodMs) * Math.PI * 2 + phase);
  return {
    ...platform,
    [axis]: platform[axis] + offset,
  };
}

function getStage(stageIndex: number): StageDefinition {
  const stage = STAGES[stageIndex];
  if (!stage) throw new RangeError(`Unknown stage index: ${stageIndex}`);
  return stage;
}

function createPlayer(stageIndex: number): PlayerState {
  return {
    ...getStage(stageIndex).playerStart,
    velocityX: 0,
    velocityY: 0,
    grounded: true,
    facing: 1,
    platformIndex: 0,
  };
}

export function createInitialGameState(): GameState {
  return {
    phase: "title",
    stageIndex: 0,
    player: createPlayer(0),
    cameraX: 0,
  };
}

export function startGame(): GameState {
  return startStage(1);
}

/** Start a stage by its user-facing number (1–3). */
export function startStage(stageNumber: number): GameState {
  if (!Number.isInteger(stageNumber) || stageNumber < 1 || stageNumber > STAGES.length) {
    throw new RangeError(`Unknown stage number: ${stageNumber}`);
  }
  const stageIndex = stageNumber - 1;
  return {
    phase: "playing",
    stageIndex,
    player: createPlayer(stageIndex),
    cameraX: 0,
  };
}

export function restartGame(): GameState {
  return startGame();
}

export function restartStage(state: GameState): GameState {
  return startStage(state.stageIndex + 1);
}

export function advanceToNextStage(state: GameState): GameState {
  if (state.phase !== "clear" || state.stageIndex >= STAGES.length - 1) return state;
  return startStage(state.stageIndex + 2);
}

function intersects(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function playerRect(player: PlayerState): Rect {
  return {
    x: player.x + 3,
    y: player.y + 2,
    width: PLAYER_SIZE.width - 6,
    height: PLAYER_SIZE.height - 2,
  };
}

function respawn(state: GameState): GameState {
  return {
    ...state,
    player: createPlayer(state.stageIndex),
    cameraX: 0,
    elapsedMs: 0,
  };
}

export function tickGame(
  state: GameState,
  input: GameInput,
  deltaMs: number,
): GameState {
  if (state.phase !== "playing") return state;

  const stage = getStage(state.stageIndex);
  const delta = Math.min(Math.max(deltaMs, 0), 32) / 1000;
  const previousElapsedMs = state.elapsedMs ?? 0;
  const elapsedMs = previousElapsedMs + delta * 1000;
  const player = { ...state.player };
  const previousBottom = state.player.y + PLAYER_SIZE.height;
  const ridingIndex =
    state.player.grounded &&
    state.player.platformIndex !== undefined &&
    stage.platforms[state.player.platformIndex]
      ? state.player.platformIndex
      : undefined;

  if (ridingIndex !== undefined) {
    const previousPlatform = getPlatformRect(
      stage.platforms[ridingIndex]!,
      previousElapsedMs,
    );
    const currentPlatform = getPlatformRect(stage.platforms[ridingIndex]!, elapsedMs);
    player.x += currentPlatform.x - previousPlatform.x;
    player.y += currentPlatform.y - previousPlatform.y;
  }

  player.velocityX = (Number(input.right) - Number(input.left)) * MOVE_SPEED;
  if (player.velocityX !== 0) player.facing = player.velocityX > 0 ? 1 : -1;

  const jumped = input.jumpPressed && player.grounded;
  if (jumped) {
    player.velocityY = -JUMP_SPEED;
    player.grounded = false;
    player.platformIndex = undefined;
  }

  player.x = Math.min(
    Math.max(0, player.x + player.velocityX * delta),
    stage.worldWidth - PLAYER_SIZE.width,
  );

  const carriedPlatform =
    ridingIndex !== undefined && !jumped
      ? getPlatformRect(stage.platforms[ridingIndex]!, elapsedMs)
      : undefined;
  const stillRiding =
    carriedPlatform !== undefined &&
    player.x + PLAYER_SIZE.width - 2 > carriedPlatform.x &&
    player.x + 2 < carriedPlatform.x + carriedPlatform.width;

  if (stillRiding && carriedPlatform) {
    player.y = carriedPlatform.y - PLAYER_SIZE.height;
    player.velocityY = 0;
    player.grounded = true;
    player.platformIndex = ridingIndex;
  } else {
    player.grounded = false;
    player.platformIndex = undefined;
    player.velocityY = Math.min(
      player.velocityY + GRAVITY * delta,
      MAX_FALL_SPEED,
    );
    player.y += player.velocityY * delta;
  }

  if (!stillRiding && player.velocityY >= 0) {
    const currentBottom = player.y + PLAYER_SIZE.height;
    const playerLeft = player.x + 2;
    const playerRight = player.x + PLAYER_SIZE.width - 2;

    for (const [platformIndex, platform] of stage.platforms.entries()) {
      const previousPlatform = getPlatformRect(platform, previousElapsedMs);
      const currentPlatform = getPlatformRect(platform, elapsedMs);
      const overlapsHorizontally =
        playerRight > currentPlatform.x &&
        playerLeft < currentPlatform.x + currentPlatform.width;
      const crossedPlatformTop =
        previousBottom <= previousPlatform.y && currentBottom >= currentPlatform.y;

      if (overlapsHorizontally && crossedPlatformTop) {
        player.y = currentPlatform.y - PLAYER_SIZE.height;
        player.velocityY = 0;
        player.grounded = true;
        player.platformIndex = platformIndex;
        break;
      }
    }
  }

  const updated: GameState = {
    phase: "playing",
    stageIndex: state.stageIndex,
    player,
    elapsedMs,
    cameraX: Math.min(
      Math.max(0, player.x + PLAYER_SIZE.width / 2 - VIEW_WIDTH / 2),
      stage.worldWidth - VIEW_WIDTH,
    ),
  };

  const bounds = playerRect(player);
  if (stage.spikes.some((spike) => intersects(bounds, spike))) {
    return respawn(updated);
  }
  if (player.y > VIEW_HEIGHT + 90) {
    return respawn(updated);
  }
  if (player.x + PLAYER_SIZE.width >= stage.goal.x) {
    return { ...updated, phase: "clear" };
  }

  return updated;
}
