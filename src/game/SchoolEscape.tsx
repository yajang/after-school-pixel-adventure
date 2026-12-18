import { useCallback, useEffect, useRef, useState } from 'react';
import { drawSchoolWorld } from './school-art';
import {
  advanceToNextStage,
  createInitialGameState,
  PLAYER_SIZE,
  restartGame,
  restartStage,
  STAGES,
  startGame,
  tickGame,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  type GameInput,
  type GameState,
} from './engine';
import {
  playGameSound,
  setGameSoundMuted,
  unlockGameAudio,
} from './sound';

const KEY_CODES = new Set(['ArrowLeft', 'ArrowRight', 'Space', 'KeyA', 'KeyD']);

function drawPixelWorld(ctx: CanvasRenderingContext2D, state: GameState, frame: number) {
  drawSchoolWorld(ctx, state, frame);
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3.5 8.2 12 3l8.5 5.2v12H3.5v-12Z" fill="#FFE7A6" stroke="#263B5A" strokeWidth="1.4" />
        <path d="M6.5 10h4v4h-4zM13.5 10h4v4h-4z" fill="#80C7E8" />
        <path d="M10 20.2v-5h4v5M2.5 8.4 12 2.6l9.5 5.8" stroke="#263B5A" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 9v6h4l5 4V5L7 9H3Z" />
      {muted
        ? <path d="m16 9 5 6m0-6-5 6" />
        : <path d="M16 9a4 4 0 0 1 0 6m2-9a7 7 0 0 1 0 12" />}
    </svg>
  );
}

function RestartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20 7v5h-5M19 12a7 7 0 1 1-2-5l3 3" />
    </svg>
  );
}

function ControlCard({ keys, title, description }: { keys: string[]; title: string; description: string }) {
  return (
    <div className="control-row">
      <div className="key-set">
        {keys.map((key) => <span className="key" key={key}>{key}</span>)}
      </div>
      <div className="control-copy">
        <strong>{title}</strong>
        {description}
      </div>
    </div>
  );
}

function SchoolEscape() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameState>(createInitialGameState());
  const pressedRef = useRef(new Set<string>());
  const jumpQueuedRef = useRef(false);
  const [game, setGame] = useState<GameState>(gameRef.current);
  const [soundMuted, setSoundMutedState] = useState(false);

  const begin = useCallback(() => {
    unlockGameAudio();
    playGameSound('ui');
    pressedRef.current.clear();
    jumpQueuedRef.current = false;
    gameRef.current = startGame();
    setGame(gameRef.current);
    canvasRef.current?.focus();
  }, []);

  const replay = useCallback(() => {
    unlockGameAudio();
    playGameSound('ui');
    pressedRef.current.clear();
    jumpQueuedRef.current = false;
    gameRef.current = restartGame();
    setGame(gameRef.current);
    canvasRef.current?.focus();
  }, []);

  const retryStage = useCallback(() => {
    unlockGameAudio();
    playGameSound('ui');
    pressedRef.current.clear();
    jumpQueuedRef.current = false;
    gameRef.current = restartStage(gameRef.current);
    setGame(gameRef.current);
    canvasRef.current?.focus();
  }, []);

  const goToNextStage = useCallback(() => {
    unlockGameAudio();
    playGameSound('ui');
    pressedRef.current.clear();
    jumpQueuedRef.current = false;
    gameRef.current = advanceToNextStage(gameRef.current);
    setGame(gameRef.current);
    canvasRef.current?.focus();
  }, []);

  const toggleSound = useCallback(() => {
    const nextMuted = !soundMuted;
    setSoundMutedState(nextMuted);
    setGameSoundMuted(nextMuted);
    if (!nextMuted) {
      unlockGameAudio();
      playGameSound('ui');
    }
  }, [soundMuted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;
    let frameId = 0;
    let previous = performance.now();
    let renderElapsed = 0;
    let frame = 0;

    const animate = (now: number) => {
      frame += 1;
      const delta = Math.min(now - previous, 32);
      previous = now;
      const current = gameRef.current;

      if (current.phase === 'playing') {
        const keys = pressedRef.current;
        const input: GameInput = {
          left: keys.has('ArrowLeft') || keys.has('KeyA'),
          right: keys.has('ArrowRight') || keys.has('KeyD'),
          jumpPressed: jumpQueuedRef.current,
        };
        jumpQueuedRef.current = false;
        const next = tickGame(current, input, delta);
        gameRef.current = next;
        if (next.phase === 'clear') {
          playGameSound(current.stageIndex === STAGES.length - 1 ? 'victory' : 'clear');
        } else {
          const spawn = STAGES[current.stageIndex]!.playerStart;
          const failed =
            next.elapsedMs === 0 &&
            next.player.x === spawn.x &&
            next.player.y === spawn.y &&
            (current.player.x !== spawn.x ||
              current.player.y !== spawn.y ||
              (current.elapsedMs ?? 0) > 0);
          if (failed) playGameSound('failure');
          else if (input.jumpPressed && current.player.grounded) playGameSound('jump');
        }
        if (next.phase !== current.phase) setGame(next);
      }

      drawPixelWorld(ctx, gameRef.current, frame);
      renderElapsed += delta;
      if (renderElapsed >= 85) {
        renderElapsed = 0;
        if (gameRef.current.phase === 'playing') setGame(gameRef.current);
      }
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (KEY_CODES.has(event.code)) event.preventDefault();
      if (gameRef.current.phase !== 'playing') return;
      unlockGameAudio();
      if (event.code === 'Space' && !event.repeat) jumpQueuedRef.current = true;
      pressedRef.current.add(event.code);
    };
    const onKeyUp = (event: KeyboardEvent) => {
      pressedRef.current.delete(event.code);
    };
    const onBlur = () => {
      pressedRef.current.clear();
      jumpQueuedRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  const isPlaying = game.phase === 'playing';
  const isClear = game.phase === 'clear';
  const stage = STAGES[game.stageIndex]!;
  const isFinalStage = game.stageIndex === STAGES.length - 1;
  const progress = Math.min(
    100,
    Math.floor(
      ((game.player.x + PLAYER_SIZE.width - stage.playerStart.x) /
        (stage.goal.x - stage.playerStart.x)) *
        100,
    ),
  );

  return (
    <main className="game-shell">
      <header className="masthead">
        <div className="brand-lockup">
          <BrandMark />
          <div>
            <p className="brand-title">학교 대탈출</p>
            <p className="brand-kicker">AFTER SCHOOL PIXEL ADVENTURE</p>
          </div>
        </div>
        <div className="header-actions">
          <div className="festival-tag">컴퓨터 동아리 · 예술제 출품작</div>
          <button
            className="restart-button"
            type="button"
            onClick={replay}
            aria-label="처음부터 다시 시작"
            title="STAGE 1부터 다시 시작"
            data-testid="button-restart-from-beginning"
          >
            <RestartIcon />
            <span>처음부터</span>
          </button>
          <button
            className="sound-toggle"
            type="button"
            onClick={toggleSound}
            aria-label={soundMuted ? '효과음 켜기' : '효과음 끄기'}
            aria-pressed={soundMuted}
            data-testid="button-toggle-sound"
          >
            <SoundIcon muted={soundMuted} />
            <span>소리 {soundMuted ? 'OFF' : 'ON'}</span>
          </button>
        </div>
      </header>

      <section className="cabinet" aria-label="학교 대탈출 게임">
        <div className="screen-frame">
          <canvas
            ref={canvasRef}
            className="game-canvas"
            width={VIEW_WIDTH}
            height={VIEW_HEIGHT}
            tabIndex={0}
            data-testid="game-canvas"
            aria-label="학교 대탈출 플레이 화면. 방향키 또는 A와 D로 이동하고 스페이스로 점프합니다."
            onPointerDown={() => {
              unlockGameAudio();
              canvasRef.current?.focus();
            }}
          />
          <div className="screen-grain" />
          <div className="screen-vignette" />

          {isPlaying && (
            <>
              <div className="stage-hud" aria-live="off">
                <div className="stage-meta">
                  <div className="hud-chip" data-testid="text-stage-number">
                    <span className="hud-dot" />
                    STAGE {game.stageIndex + 1} / {STAGES.length}
                  </div>
                  <div className="stage-label-group">
                    <span className="stage-name" data-testid="text-stage-name">{stage.name}</span>
                    {stage.difficultyLabel && (
                      <span className="stage-difficulty">{stage.difficultyLabel}</span>
                    )}
                  </div>
                </div>
                <div className="progress-wrap">
                  <div className="progress-label" data-testid="text-stage-progress">
                    <span>도착까지</span><span>{progress}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                </div>
              </div>
              <div className="playing-hint">구덩이와 가시를 피해 발판을 밟아!</div>
            </>
          )}

          {!isPlaying && !isClear && (
            <div className="game-overlay">
              <div className="title-panel">
                <div className="eyebrow">종이 울렸다! 이제 탈출 시간</div>
                <h1 className="game-title">학교 대탈출</h1>
                <p className="title-subtitle">교실에서 옥상까지, 세 곳을 무사히 통과해 보자!</p>
                <div className="controls">
                  <ControlCard keys={['←', '→']} title="좌우 이동" description="방향키 또는 A · D" />
                  <ControlCard keys={['SPACE']} title="점프" description="플랫폼 위에서 다시 점프" />
                </div>
                <button className="primary-button" type="button" onClick={begin} data-testid="button-start-game">
                  탈출 시작하기 <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          )}

          {isClear && (
            <div className="game-overlay">
              <div className="title-panel clear-panel">
                <div className="clear-stamp" data-testid="status-stage-clear">
                  {isFinalStage ? 'ALL STAGES COMPLETE' : `STAGE ${game.stageIndex + 1} CLEAR`}
                </div>
                <h2 className="game-title" data-testid="text-clear-title">
                  {isFinalStage ? '학교 대탈출 완료!' : `${stage.name} 통과!`}
                </h2>
                <p className="clear-copy">
                  {isFinalStage
                    ? <>세 곳을 모두 무사히 빠져나왔어요.<br />멋진 탈출, 축하합니다!</>
                    : <>목표 지점에 도착했어요.<br />다음 학교 구역으로 이동해요.</>}
                </p>
                <div className="clear-actions">
                  <button
                    className="primary-button"
                    type="button"
                    onClick={isFinalStage ? replay : goToNextStage}
                    data-testid={isFinalStage ? 'button-restart-game' : 'button-next-stage'}
                  >
                    {isFinalStage ? '전체 다시 시작하기' : `STAGE ${game.stageIndex + 2} 도전하기`}
                    <span className="button-arrow" aria-hidden="true">{isFinalStage ? '↻' : '→'}</span>
                  </button>
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={retryStage}
                    data-testid="button-retry-stage"
                  >
                    현재 스테이지 다시하기
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="footer-note">
        <span>교실에서 옥상까지, 한 칸씩</span>
        <span>학교 종이 울리기 전에 탈출!</span>
      </footer>
    </main>
  );
}

export default SchoolEscape;
