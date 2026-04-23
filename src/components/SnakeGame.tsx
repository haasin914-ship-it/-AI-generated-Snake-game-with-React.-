import { memo } from 'react';
import { useSnake, GRID_SIZE } from '../hooks/useSnake';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCcw } from 'lucide-react';

export const SnakeGame = memo(function SnakeGame() {
  const { snake, food, score, gameOver, isPaused, resetGame } = useSnake();

  // Draw grid
  const cells = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
      const isHead = snake[0].x === x && snake[0].y === y;
      const isFood = food.x === x && food.y === y;
      
      cells.push(
        <div
          key={`${x}-${y}`}
          className={`w-full h-full rounded-sm transition-all duration-75
            ${isHead ? 'bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.8)] z-10 scale-110' : ''}
            ${isSnake && !isHead ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]' : ''}
            ${isFood ? 'bg-lime-400 animate-pulse shadow-[0_0_12px_rgba(163,230,53,0.9)]' : ''}
            ${!isSnake && !isFood ? 'bg-zinc-900/30' : ''}
          `}
        />
      );
    }
  }

  return (
    <div className="flex flex-col items-center w-full max-w-[500px]">
      <div className="flex justify-between items-center w-full mb-4 px-2">
        <div className="font-neon text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_8px_rgba(232,121,249,0.5)]">
          SCORE: {score.toString().padStart(4, '0')}
        </div>
        <div className="text-zinc-500 text-sm font-neon">
          {isPaused ? 'PAUSED' : 'PLAYING'}
        </div>
      </div>

      <div className="relative p-2 rounded-xl bg-zinc-900/50 border border-zinc-800 shadow-[0_0_30px_rgba(34,211,238,0.1)] backdrop-blur-sm">
        <div 
          className="grid gap-[2px] bg-zinc-950 p-[2px] rounded-lg"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: '100%',
            aspectRatio: '1/1'
          }}
        >
          {cells}
        </div>

        <AnimatePresence>
          {gameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md flex flex-col items-center justify-center rounded-xl z-20"
            >
              <div className="font-neon text-4xl text-rose-500 mb-2 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]">GAME OVER</div>
              <div className="font-neon text-xl text-zinc-300 mb-8">FINAL SCORE: {score}</div>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-950 border border-cyan-400 text-cyan-400 font-neon hover:bg-cyan-900 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all active:scale-95"
              >
                <RefreshCcw size={18} />
                PLAY AGAIN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-4 text-xs text-zinc-600 flex gap-4 uppercase font-neon tracking-wider">
        <span>WASD / Arrows to move</span>
        <span>Space to pause</span>
      </div>
    </div>
  );
});
