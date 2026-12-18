import {
  getPlatformRect,
  PLAYER_SIZE,
  STAGES,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  type GameState,
  type Rect,
} from './engine';

export function drawSchoolWorld(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  frame: number,
) {
  const camera = state.cameraX;
  const stage = STAGES[state.stageIndex]!;

  if (state.stageIndex === 0) drawClassroom(ctx, camera);
  else if (state.stageIndex === 1) drawHallway(ctx, camera);
  else drawRooftop(ctx, camera, frame);

  for (const platform of stage.platforms) {
    drawPlatform(
      ctx,
      getPlatformRect(platform, state.elapsedMs ?? 0),
      state.stageIndex,
      camera,
      Boolean(platform.motion),
    );
  }

  for (const spike of stage.spikes) {
    drawHazard(ctx, spike, state.stageIndex, camera);
  }

  drawExitDoor(ctx, stage.goal, camera, frame, state.stageIndex);
  drawStudent(ctx, state, frame, camera);
}

function drawClassroom(ctx: CanvasRenderingContext2D, camera: number) {
  ctx.fillStyle = '#fff2d7';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#d9edda';
  ctx.fillRect(0, 326, VIEW_WIDTH, 114);
  ctx.fillStyle = '#f3d9a7';
  ctx.fillRect(0, 315, VIEW_WIDTH, 12);
  ctx.fillStyle = '#c5ac87';
  ctx.fillRect(0, 430, VIEW_WIDTH, 10);

  const scroll = (camera * 0.17) % 480;
  for (let i = -1; i < 4; i += 1) {
    const x = Math.round(i * 480 - scroll);

    // Tall classroom window with a sunny view and chunky muntins.
    ctx.fillStyle = '#b58359';
    ctx.fillRect(x + 24, 55, 104, 132);
    ctx.fillStyle = '#fff9e8';
    ctx.fillRect(x + 30, 61, 92, 120);
    ctx.fillStyle = '#a8dff0';
    ctx.fillRect(x + 35, 66, 82, 110);
    ctx.fillStyle = '#d6f3f3';
    ctx.fillRect(x + 39, 70, 31, 35);
    ctx.fillStyle = '#fff1b5';
    ctx.fillRect(x + 82, 79, 22, 22);
    ctx.fillStyle = '#fff9e8';
    ctx.fillRect(x + 75, 66, 5, 110);
    ctx.fillRect(x + 35, 117, 82, 5);
    ctx.fillStyle = '#b58359';
    ctx.fillRect(x + 18, 184, 116, 8);
    ctx.fillRect(x + 20, 193, 7, 25);
    ctx.fillRect(x + 125, 193, 7, 25);

    // Chalkboard and simple chalk marks.
    ctx.fillStyle = '#8d6244';
    ctx.fillRect(x + 158, 82, 215, 144);
    ctx.fillStyle = '#4c866f';
    ctx.fillRect(x + 166, 90, 199, 126);
    ctx.fillStyle = '#e6f3cf';
    ctx.fillRect(x + 184, 112, 74, 4);
    ctx.fillRect(x + 184, 125, 102, 3);
    ctx.fillRect(x + 184, 138, 55, 3);
    ctx.fillStyle = '#f0cd7e';
    ctx.fillRect(x + 305, 111, 34, 4);
    ctx.fillRect(x + 305, 124, 40, 4);
    ctx.fillStyle = '#b58359';
    ctx.fillRect(x + 166, 220, 199, 8);
    ctx.fillStyle = '#f3e2ad';
    ctx.fillRect(x + 174, 228, 20, 5);
    ctx.fillStyle = '#edb86d';
    ctx.fillRect(x + 347, 230, 8, 4);

    // Class clock.
    ctx.fillStyle = '#9b7656';
    ctx.fillRect(x + 408, 50, 39, 39);
    ctx.fillStyle = '#fff9e5';
    ctx.fillRect(x + 413, 55, 29, 29);
    ctx.fillStyle = '#4e5870';
    ctx.fillRect(x + 426, 60, 3, 11);
    ctx.fillRect(x + 426, 68, 9, 3);

    // A tiny classroom notice board.
    ctx.fillStyle = '#d69469';
    ctx.fillRect(x + 398, 117, 48, 64);
    ctx.fillStyle = '#fff1c8';
    ctx.fillRect(x + 404, 123, 36, 52);
    ctx.fillStyle = '#89b9d5';
    ctx.fillRect(x + 410, 131, 24, 5);
    ctx.fillStyle = '#e9a978';
    ctx.fillRect(x + 410, 142, 18, 4);
    ctx.fillStyle = '#8dba8e';
    ctx.fillRect(x + 410, 153, 22, 4);
  }
}

function drawHallway(ctx: CanvasRenderingContext2D, camera: number) {
  ctx.fillStyle = '#f7eedc';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#d9eee4';
  ctx.fillRect(0, 300, VIEW_WIDTH, 118);
  ctx.fillStyle = '#a8cdbd';
  ctx.fillRect(0, 293, VIEW_WIDTH, 8);
  ctx.fillStyle = '#ead0a0';
  ctx.fillRect(0, 418, VIEW_WIDTH, 22);

  const scroll = (camera * 0.22) % 176;
  for (let i = -1; i < 8; i += 1) {
    const x = Math.round(i * 176 - scroll);
    const colors = ['#92c5d2', '#e8a59a', '#e6c16f', '#a8c99a'];
    const color = colors[(i + 8) % colors.length]!;

    // School lockers with vents, handles, and number plates.
    ctx.fillStyle = '#a8a08b';
    ctx.fillRect(x + 8, 83, 150, 218);
    ctx.fillStyle = color;
    ctx.fillRect(x + 12, 87, 142, 210);
    ctx.fillStyle = 'rgba(255,255,255,.44)';
    ctx.fillRect(x + 18, 94, 5, 193);
    ctx.fillStyle = 'rgba(58,67,69,.18)';
    ctx.fillRect(x + 80, 87, 4, 210);
    ctx.fillRect(x + 151, 87, 4, 210);
    ctx.fillStyle = '#48545b';
    ctx.fillRect(x + 31, 105, 25, 3);
    ctx.fillRect(x + 31, 112, 25, 3);
    ctx.fillRect(x + 31, 119, 25, 3);
    ctx.fillRect(x + 66, 174, 5, 18);
    ctx.fillRect(x + 137, 174, 5, 18);
    ctx.fillStyle = '#fff3d0';
    ctx.fillRect(x + 99, 98, 26, 17);
    ctx.fillStyle = '#6e7881';
    ctx.fillRect(x + 105, 103, 14, 3);
    ctx.fillRect(x + 105, 108, 10, 2);
  }

  // Hallway floor tile seams stay in the distant background, below the platforms.
  ctx.fillStyle = '#d2b98c';
  ctx.fillRect(0, 438, VIEW_WIDTH, 3);
  ctx.fillStyle = 'rgba(134,113,81,.24)';
  const floorScroll = (camera * 0.45) % 96;
  for (let x = -96 - floorScroll; x < VIEW_WIDTH; x += 96) {
    ctx.fillRect(x, 440, 2, 100);
    ctx.fillRect(x + 44, 487, 2, 53);
  }
}

function drawRooftop(ctx: CanvasRenderingContext2D, camera: number, frame: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  sky.addColorStop(0, '#8ed8f0');
  sky.addColorStop(0.64, '#d7f2e5');
  sky.addColorStop(1, '#eff2cf');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

  // Soft square sun and blocky clouds.
  ctx.fillStyle = '#fff0aa';
  ctx.fillRect(786, 55, 52, 52);
  ctx.fillStyle = '#fff8ce';
  ctx.fillRect(794, 47, 36, 8);
  ctx.fillRect(794, 107, 36, 8);
  ctx.fillRect(778, 63, 8, 36);
  ctx.fillRect(838, 63, 8, 36);

  for (let i = 0; i < 6; i += 1) {
    const x = ((i * 227 + 36 - camera * 0.08) % (VIEW_WIDTH + 150) + VIEW_WIDTH + 150) % (VIEW_WIDTH + 150) - 75;
    const y = 104 + (i % 3) * 48;
    ctx.fillStyle = '#f8fff4';
    ctx.fillRect(x, y + 8, 55, 13);
    ctx.fillRect(x + 11, y, 26, 12);
    ctx.fillRect(x + 38, y + 3, 18, 10);
    ctx.fillStyle = 'rgba(91,172,190,.18)';
    ctx.fillRect(x + 8, y + 21, 43, 3);
  }

  // Distant neighborhood and the school roof fixtures create depth without hiding gaps.
  const skylineScroll = (camera * 0.13) % 220;
  for (let i = -1; i < 7; i += 1) {
    const x = Math.round(i * 220 - skylineScroll);
    const height = 64 + ((i * 29 + 220) % 52);
    const y = 365 - height;
    ctx.fillStyle = i % 2 === 0 ? '#a9cbd1' : '#b9d5ca';
    ctx.fillRect(x + 14, y, 145, height + 26);
    ctx.fillStyle = '#87b3bf';
    ctx.fillRect(x + 14, y, 145, 7);
    ctx.fillStyle = '#e8f3d7';
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        ctx.fillRect(x + 28 + col * 29, y + 18 + row * 21, 12, 9);
      }
    }
  }

  const fixtureX = 635 - Math.round((camera * 0.25) % 760);
  ctx.fillStyle = '#8a9a8e';
  ctx.fillRect(fixtureX, 327, 90, 7);
  ctx.fillRect(fixtureX + 9, 334, 7, 53);
  ctx.fillRect(fixtureX + 74, 334, 7, 53);
  ctx.fillStyle = '#d2e8dd';
  ctx.fillRect(fixtureX + 18, 337, 54, 36);
  ctx.fillStyle = '#91bdad';
  ctx.fillRect(fixtureX + 26, 345, 38, 6);
  ctx.fillRect(fixtureX + 26, 356, 28, 4);
  ctx.fillStyle = '#e6bd6e';
  ctx.fillRect(fixtureX + 26, 365, 34, 4);

  if (frame % 80 < 40) {
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.fillRect(0, 0, VIEW_WIDTH, 5);
  }
}

function drawPlatform(
  ctx: CanvasRenderingContext2D,
  platform: Rect,
  stageIndex: number,
  camera: number,
  isMoving: boolean,
) {
  const x = Math.round(platform.x - camera);
  if (x + platform.width < -8 || x > VIEW_WIDTH + 8) return;
  const isGround = platform.height > 40;

  if (stageIndex === 0) {
    ctx.fillStyle = '#966b4b';
    ctx.fillRect(x, platform.y, platform.width, platform.height);
    ctx.fillStyle = '#d9a76a';
    ctx.fillRect(x, platform.y, platform.width, 6);
    ctx.fillStyle = '#f4d89e';
    ctx.fillRect(x, platform.y, platform.width, 3);
    if (isGround) {
      ctx.fillStyle = '#b88758';
      for (let tileX = x + 10; tileX < x + platform.width; tileX += 58) {
        ctx.fillRect(tileX, platform.y + 21, 2, Math.max(6, platform.height - 22));
        ctx.fillRect(tileX + 15, platform.y + 44, 22, 3);
      }
    } else {
      ctx.fillStyle = '#845b3e';
      ctx.fillRect(x + 7, platform.y + platform.height, 6, 20);
      ctx.fillRect(x + platform.width - 13, platform.y + platform.height, 6, 20);
      ctx.fillStyle = '#bf8750';
      ctx.fillRect(x + 10, platform.y + 6, Math.max(0, platform.width - 20), 8);
      ctx.fillStyle = '#f1d39a';
      ctx.fillRect(x + 16, platform.y + 8, Math.max(0, platform.width - 32), 3);
    }
    return;
  }

  if (stageIndex === 1 && !isGround) {
    // Books form the small stepping platforms in the corridor.
    ctx.fillStyle = '#655d5a';
    ctx.fillRect(x, platform.y + 13, platform.width, 5);
    ctx.fillStyle = '#fff0ce';
    ctx.fillRect(x + 2, platform.y + 9, platform.width - 4, 8);
    ctx.fillStyle = '#d88a6d';
    ctx.fillRect(x + 2, platform.y + 4, platform.width - 8, 7);
    ctx.fillStyle = '#f3d37e';
    ctx.fillRect(x + 4, platform.y + 4, Math.max(0, platform.width - 12), 2);
    ctx.fillStyle = '#789fbd';
    ctx.fillRect(x + 7, platform.y, platform.width - 7, 7);
    ctx.fillStyle = '#eaf4d7';
    ctx.fillRect(x + 11, platform.y + 2, Math.max(0, platform.width - 17), 2);
    drawMotionCue(ctx, x, platform.y, platform.width, isMoving);
    return;
  }

  const base = stageIndex === 1 ? '#858b83' : '#ae694b';
  const top = stageIndex === 1 ? '#d6c99e' : '#f0bd82';
  const side = stageIndex === 1 ? '#66746f' : '#8f553f';
  ctx.fillStyle = base;
  ctx.fillRect(x, platform.y, platform.width, platform.height);
  ctx.fillStyle = top;
  ctx.fillRect(x, platform.y, platform.width, 6);
  ctx.fillStyle = stageIndex === 1 ? '#efe4bd' : '#ffd9a3';
  ctx.fillRect(x, platform.y, platform.width, 3);
  ctx.fillStyle = side;
  for (let tileX = x + 10; tileX < x + platform.width; tileX += 28) {
    ctx.fillRect(tileX, platform.y + 8, 2, Math.max(5, platform.height - 8));
  }
  if (isGround) {
    ctx.fillStyle = 'rgba(255,255,255,.13)';
    for (let tileX = x + 26; tileX < x + platform.width; tileX += 54) {
      ctx.fillRect(tileX, platform.y + 28, 25, 3);
    }
  }
  drawMotionCue(ctx, x, platform.y, platform.width, isMoving);
}

function drawMotionCue(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  isMoving: boolean,
) {
  if (!isMoving) return;
  ctx.fillStyle = '#fff2c8';
  ctx.fillRect(x + 2, y - 6, 3, 2);
  ctx.fillRect(x + width - 5, y - 6, 3, 2);
  ctx.fillStyle = '#df8f70';
  ctx.fillRect(x + Math.floor(width / 2) - 1, y - 6, 3, 2);
}

function drawHazard(ctx: CanvasRenderingContext2D, hazard: Rect, stageIndex: number, camera: number) {
  const x = Math.round(hazard.x - camera);
  if (x + hazard.width < -8 || x > VIEW_WIDTH + 8) return;
  const count = Math.max(2, Math.floor(hazard.width / 13));
  const tooth = hazard.width / count;
  const outline = stageIndex === 2 ? '#7b4d42' : '#785353';
  const fill = stageIndex === 1 ? '#e98a66' : '#ed8a80';

  for (let i = 0; i < count; i += 1) {
    const left = x + i * tooth;
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.moveTo(left, hazard.y + hazard.height);
    ctx.lineTo(left + tooth / 2, hazard.y);
    ctx.lineTo(left + tooth, hazard.y + hazard.height);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(left + 2, hazard.y + hazard.height - 2);
    ctx.lineTo(left + tooth / 2, hazard.y + 5);
    ctx.lineTo(left + tooth - 2, hazard.y + hazard.height - 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff0ce';
    ctx.fillRect(left + tooth / 2 - 1, hazard.y + 7, 2, 4);
  }
}

function drawExitDoor(
  ctx: CanvasRenderingContext2D,
  goal: Rect,
  camera: number,
  frame: number,
  stageIndex: number,
) {
  const x = Math.round(goal.x - camera);
  if (x + goal.width < -60 || x > VIEW_WIDTH + 60) return;
  const glow = frame % 48 < 24 ? 1 : 0;
  ctx.fillStyle = glow ? 'rgba(255,232,160,.32)' : 'rgba(255,232,160,.2)';
  ctx.fillRect(x - 12, goal.y - 12, goal.width + 24, goal.height + 18);

  ctx.fillStyle = '#79543e';
  ctx.fillRect(x + 4, goal.y, goal.width - 8, goal.height);
  ctx.fillStyle = '#f0d59a';
  ctx.fillRect(x + 9, goal.y + 5, goal.width - 18, goal.height - 5);
  ctx.fillStyle = '#80bdc7';
  ctx.fillRect(x + 14, goal.y + 26, goal.width - 28, 28);
  ctx.fillStyle = '#e9f8dc';
  ctx.fillRect(x + 17, goal.y + 29, 9, 10);
  ctx.fillRect(x + 29, goal.y + 29, 9, 10);
  ctx.fillStyle = '#bc7d52';
  ctx.fillRect(x + 12, goal.y + 58, goal.width - 24, goal.height - 61);
  ctx.fillStyle = '#f6d777';
  ctx.fillRect(x + goal.width - 18, goal.y + 65, 3, 4);

  ctx.fillStyle = '#568a68';
  ctx.fillRect(x + 4, goal.y - 10, goal.width - 8, 12);
  ctx.fillStyle = '#fff7db';
  ctx.font = 'bold 7px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(stageIndex === 2 ? '옥상' : '출구', x + goal.width / 2, goal.y - 4);
}

function drawStudent(ctx: CanvasRenderingContext2D, state: GameState, frame: number, camera: number) {
  const { player } = state;
  const x = Math.round(player.x - camera);
  const bob = player.grounded && player.velocityX !== 0 ? (frame % 12 < 6 ? 1 : 0) : 0;
  const y = Math.round(player.y + bob);
  const flip = player.facing === -1;

  const part = (left: number, top: number, width: number, height: number, color: string) => {
    const drawnX = x + (flip ? PLAYER_SIZE.width - left - width : left);
    ctx.fillStyle = color;
    ctx.fillRect(drawnX, y + top, width, height);
  };

  ctx.fillStyle = 'rgba(73,81,77,.2)';
  ctx.fillRect(x + 3, y + PLAYER_SIZE.height, 23, 3);

  // Backpack, shoulder straps, and shoes.
  part(0, 15, 7, 12, '#b66f54');
  part(1, 18, 5, 6, '#d99163');
  part(4, 17, 3, 9, '#435678');
  part(5, 30, 8, 3, '#fff4d8');
  part(5, 32, 9, 2, '#37465f');
  part(16, 30, 8, 3, '#fff4d8');
  part(15, 32, 9, 2, '#37465f');

  // Legs and navy school uniform.
  part(8, 26, 4, 5, '#f0bd91');
  part(17, 26, 4, 5, '#f0bd91');
  part(5, 19, 19, 9, '#405b80');
  part(7, 22, 15, 2, '#597498');
  part(11, 17, 7, 11, '#fff4dc');
  part(10, 17, 3, 3, '#fff4dc');
  part(16, 17, 3, 3, '#fff4dc');
  part(13, 18, 3, 2, '#d76f67');
  part(13, 20, 3, 6, '#d76f67');
  part(21, 21, 2, 3, '#f2d174');

  // Arms and hands.
  part(3, 18, 4, 8, '#405b80');
  part(2, 24, 4, 4, '#f3c49b');
  part(21, 18, 4, 8, '#405b80');
  part(23, 24, 4, 4, '#f3c49b');

  // Face, hair, bangs, eyes, and small rosy cheeks.
  part(6, 6, 16, 14, '#f5c99e');
  part(5, 5, 18, 7, '#46343a');
  part(7, 10, 7, 3, '#46343a');
  part(17, 9, 5, 4, '#46343a');
  part(9, 13, 2, 3, '#343641');
  part(18, 13, 2, 3, '#343641');
  part(7, 16, 3, 2, '#e89a8d');
  part(20, 16, 3, 2, '#e89a8d');
  part(13, 17, 4, 2, '#d68a73');
  part(11, 19, 9, 2, '#405b80');

  if (!player.grounded) {
    part(0, 27, 3, 3, '#d99163');
    part(24, 27, 3, 3, '#d99163');
  }
}
