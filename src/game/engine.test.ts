import assert from "node:assert/strict";
import { test } from "vitest";
import {
  advanceToNextStage,
  getPlatformRect,
  PLAYER_SIZE,
  restartGame,
  restartStage,
  STAGES,
  startGame,
  startStage,
  tickGame,
  VIEW_HEIGHT,
  type GameState,
  type Platform,
} from "./engine.ts";

const noInput = { left: false, right: false, jumpPressed: false };

function landedOn(state: GameState, platform: Platform): boolean {
  const bounds = getPlatformRect(platform, state.elapsedMs ?? 0);
  return (
    state.player.grounded &&
    Math.abs(state.player.y + PLAYER_SIZE.height - bounds.y) < 0.01 &&
    state.player.x + PLAYER_SIZE.width > bounds.x &&
    state.player.x < bounds.x + bounds.width
  );
}

function canJumpBetween(
  stageNumber: number,
  sourceIndex: number,
  targetIndex: number,
): boolean {
  const stageIndex = stageNumber - 1;
  const stage = STAGES[stageIndex]!;
  const source = STAGES[stageIndex]!.platforms[sourceIndex]!;
  const target = STAGES[stageIndex]!.platforms[targetIndex]!;
  const maxPeriod = Math.max(
    1200,
    ...STAGES[stageIndex]!.platforms.map((platform) => platform.motion?.periodMs ?? 0),
  );

  for (let startTime = 0; startTime <= maxPeriod; startTime += 150) {
    const currentSource = getPlatformRect(source, startTime);
    const firstX = Math.max(0, currentSource.x - PLAYER_SIZE.width + 3);
    const lastX = Math.min(
      stage.worldWidth - PLAYER_SIZE.width,
      currentSource.x + currentSource.width - 3,
    );
    const launchXs = [0, 0.25, 0.5, 0.65, 0.75, 1].map((fraction) =>
      Math.round(firstX + (lastX - firstX) * fraction),
    );

    for (const startX of new Set(launchXs)) {
      for (let rightFrames = 1; rightFrames <= 40; rightFrames += 1) {
        let state: GameState = {
          phase: "playing",
          stageIndex,
          cameraX: 0,
          elapsedMs: startTime,
          player: {
            x: startX,
            y: currentSource.y - PLAYER_SIZE.height,
            velocityX: 0,
            velocityY: 0,
            grounded: true,
            facing: 1,
            platformIndex: sourceIndex,
          },
        };

        for (let frame = 0; frame < 68; frame += 1) {
          state = tickGame(
            state,
            {
              left: false,
              right: frame < rightFrames,
              jumpPressed: frame === 0,
            },
            16,
          );
          if (landedOn(state, target)) return true;
          if (state.player.grounded) break;
          if (state.elapsedMs === 0 && frame > 0) break;
        }
      }
    }
  }

  return false;
}

function canJumpToGoal(stageNumber: number, sourceIndex: number): boolean {
  const stageIndex = stageNumber - 1;
  const stage = STAGES[stageIndex]!;
  const source = stage.platforms[sourceIndex]!;
  const maxPeriod = source.motion?.periodMs ?? 1200;

  for (let startTime = 0; startTime <= maxPeriod; startTime += 100) {
    const currentSource = getPlatformRect(source, startTime);
    const firstX = Math.max(0, currentSource.x - PLAYER_SIZE.width + 3);
    const lastX = Math.min(
      stage.worldWidth - PLAYER_SIZE.width,
      currentSource.x + currentSource.width - 3,
    );

    for (const startX of [firstX, (firstX + lastX) / 2, lastX]) {
      for (let rightFrames = 1; rightFrames <= 42; rightFrames += 1) {
        let state: GameState = {
          phase: "playing",
          stageIndex,
          cameraX: 0,
          elapsedMs: startTime,
          player: {
            x: startX,
            y: currentSource.y - PLAYER_SIZE.height,
            velocityX: 0,
            velocityY: 0,
            grounded: true,
            facing: 1,
            platformIndex: sourceIndex,
          },
        };

        for (let frame = 0; frame < 68; frame += 1) {
          state = tickGame(
            state,
            {
              left: false,
              right: frame < rightFrames,
              jumpPressed: frame === 0,
            },
            16,
          );
          if (state.phase === "clear") return true;
          if (state.player.grounded || (state.elapsedMs === 0 && frame > 0)) break;
        }
      }
    }
  }

  return false;
}

test("the original STAGE 1 map coordinates remain unchanged", () => {
  assert.deepEqual(STAGES[0]!.playerStart, { x: 66, y: 406 });
  assert.deepEqual(STAGES[0]!.platforms, [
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
  ]);
  assert.deepEqual(STAGES[0]!.spikes, [
    { x: 300, y: 414, width: 54, height: 26 },
    { x: 682, y: 332, width: 48, height: 24 },
    { x: 1116, y: 326, width: 48, height: 24 },
    { x: 1250, y: 414, width: 48, height: 26 },
    { x: 1579, y: 316, width: 52, height: 24 },
    { x: 2026, y: 414, width: 56, height: 26 },
    { x: 2149, y: 326, width: 48, height: 24 },
    { x: 2580, y: 414, width: 58, height: 26 },
  ]);
  assert.deepEqual(STAGES[0]!.goal, { x: 2800, y: 344, width: 54, height: 96 });
});

test("each stage starts, clears, retries, and resets to its own spawn", () => {
  for (let stageNumber = 1; stageNumber <= STAGES.length; stageNumber += 1) {
    const stageIndex = stageNumber - 1;
    const stage = STAGES[stageIndex]!;
    const started = startStage(stageNumber);

    assert.equal(started.phase, "playing");
    assert.equal(started.stageIndex, stageIndex);
    assert.deepEqual(
      { x: started.player.x, y: started.player.y },
      stage.playerStart,
    );
    assert.equal(advanceToNextStage(started), started);

    const atGoal: GameState = {
      ...started,
      player: {
        ...started.player,
        x: stage.goal.x - PLAYER_SIZE.width,
        y: stage.goal.y,
        grounded: false,
        velocityY: 0,
      },
    };
    const cleared = tickGame(atGoal, noInput, 16);
    assert.equal(cleared.phase, "clear");
    assert.equal(cleared.stageIndex, stageIndex);

    const retried = restartStage(cleared);
    assert.equal(retried.phase, "playing");
    assert.equal(retried.stageIndex, stageIndex);
    assert.deepEqual(
      { x: retried.player.x, y: retried.player.y },
      stage.playerStart,
    );

    if (stageNumber < STAGES.length) {
      const next = advanceToNextStage(cleared);
      assert.equal(next.phase, "playing");
      assert.equal(next.stageIndex, stageIndex + 1);
      assert.deepEqual(
        { x: next.player.x, y: next.player.y },
        STAGES[stageIndex + 1]!.playerStart,
      );
    } else {
      assert.equal(advanceToNextStage(cleared), cleared);
      const replayed = restartGame();
      assert.equal(replayed.phase, "playing");
      assert.equal(replayed.stageIndex, 0);
      assert.deepEqual(
        { x: replayed.player.x, y: replayed.player.y },
        STAGES[0]!.playerStart,
      );
      assert.deepEqual(replayed.player, {
        x: STAGES[0]!.playerStart.x,
        y: STAGES[0]!.playerStart.y,
        velocityX: 0,
        velocityY: 0,
        grounded: true,
        facing: 1,
        platformIndex: 0,
      });
      assert.equal(replayed.cameraX, 0);
      assert.equal(replayed.elapsedMs, undefined);
    }

    const fallen = tickGame(
      {
        ...started,
        player: { ...started.player, y: VIEW_HEIGHT + 160, grounded: false },
      },
      noInput,
      16,
    );
    assert.equal(fallen.phase, "playing");
    assert.equal(fallen.stageIndex, stageIndex);
    assert.deepEqual(
      { x: fallen.player.x, y: fallen.player.y },
      stage.playerStart,
    );
  }
});

test("every STAGE 2 and STAGE 3 route jump is reachable, including moving platforms", () => {
  for (const stageNumber of [2, 3]) {
    const route = STAGES[stageNumber - 1]!.platforms;
    for (let index = 0; index < route.length - 1; index += 1) {
      assert.equal(
        canJumpBetween(stageNumber, index, index + 1),
        true,
        `STAGE ${stageNumber}: platform ${index + 1} to ${index + 2}`,
      );
    }
  }
});

test("STAGE 3's final moving-platform jump can reach the goal", () => {
  assert.equal(canJumpToGoal(3, STAGES[2]!.platforms.length - 1), true);
});

test("moving platforms carry the player and stage retries reset their timing", () => {
  const started = startStage(2);
  const stage = STAGES[1]!;
  let movedState = started;

  for (const axis of ["x", "y"] as const) {
    const platformIndex = stage.platforms.findIndex(
      (platform) => platform.motion?.axis === axis,
    );
    const platform = stage.platforms[platformIndex]!;
    const initialBounds = getPlatformRect(platform, 0);
    const riding: GameState = {
      ...started,
      player: {
        ...started.player,
        x: initialBounds.x + initialBounds.width - PLAYER_SIZE.width + 4,
        y: initialBounds.y - PLAYER_SIZE.height,
        grounded: true,
        platformIndex,
      },
    };
    const moved = tickGame(riding, noInput, 32);
    const currentBounds = getPlatformRect(platform, moved.elapsedMs ?? 0);

    assert.equal(moved.player.grounded, true);
    assert.equal(moved.player.platformIndex, platformIndex);
    assert.ok(Math.abs(moved.player.y + PLAYER_SIZE.height - currentBounds.y) < 0.01);
    if (axis === "x") assert.ok(moved.player.x > riding.player.x);
    else assert.ok(moved.player.y > riding.player.y);
    movedState = moved;
  }

  const retried = restartStage(movedState);
  assert.equal(retried.elapsedMs, undefined);
  assert.equal(retried.player.platformIndex, 0);
});

test("left/right movement and jumping still work in all three stages", () => {
  for (let stageNumber = 1; stageNumber <= STAGES.length; stageNumber += 1) {
    const started = startStage(stageNumber);
    const moved = tickGame(started, { left: false, right: true, jumpPressed: false }, 16);
    const jumped = tickGame(started, { left: false, right: false, jumpPressed: true }, 16);

    assert.ok(moved.player.x > started.player.x, `STAGE ${stageNumber} moves right`);
    assert.ok(jumped.player.y < started.player.y, `STAGE ${stageNumber} jumps`);
  }
});

test("the original no-argument start and restart still begin on STAGE 1", () => {
  assert.equal(startGame().stageIndex, 0);
  assert.equal(restartGame().stageIndex, 0);
});
