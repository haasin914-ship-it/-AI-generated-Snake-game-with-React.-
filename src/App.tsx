/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 sm:p-8 font-sans relative overflow-hidden selection:bg-cyan-500/30">
      {/* Background neon ambient effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Scanline overlay for retro effect */}
      <div className="fixed inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgoJPHJlY3Qgd2lkdGg9IjQiIGhlaWdodD0iMSIgZmlsbD0icmdiYSgwLDAsMCwwLjA1KSIvPgo8L3N2Zz4=')] opacity-50 z-50"></div>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 relative z-10">
        
        {/* Left/Top Section: Aesthetics / Branding */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left pt-0 lg:pt-12 order-1 lg:order-none">
          <h1 className="font-neon text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-br from-zinc-100 to-zinc-500">
            NEON
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              SNAKE
            </span>
          </h1>
          <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest mb-8">
            Audio-Visual Terminal v1.0
          </p>
          
          <MusicPlayer />
        </div>

        {/* Right/Bottom Section: Game Board */}
        <div className="flex flex-col items-center justify-center w-full lg:w-auto order-2 lg:order-none">
          <SnakeGame />
        </div>

      </div>
    </div>
  );
}
