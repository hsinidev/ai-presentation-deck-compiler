import React from 'react';
import { Sparkles, Maximize2, Monitor } from 'lucide-react';
import { DeckSlide } from '../types/ipc';

interface CenterSlideCanvasProps {
  slide: DeckSlide;
}

export const CenterSlideCanvas: React.FC<CenterSlideCanvasProps> = ({ slide }) => {
  return (
    <div className="flex-1 bg-[#05070a] flex flex-col items-center justify-center p-8 overflow-y-auto">
      {/* 16:9 Slide Canvas Frame */}
      <div className="w-full max-w-4xl aspect-[16/9] bg-[#0c1018] border border-[#1e2b42] rounded-2xl p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
        {/* Subtle Background Radial Gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#8b5cf6]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Slide Header */}
        <div className="flex items-center justify-between border-b border-[#1e2b42] pb-4 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]" />
            <span className="text-xs font-mono text-[#94a3b8]">SLIDE 0{slide.slide_index}</span>
          </div>
          <span className="text-xs font-mono text-[#06b6d4]">Antigravity 2026</span>
        </div>

        {/* Slide Body Content Rendered */}
        <div className="flex-1 flex flex-col justify-center space-y-4 relative z-10 py-6">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight">
            {slide.title}
          </h2>

          <div className="text-sm text-[#cbd5e1] leading-relaxed whitespace-pre-line font-sans space-y-2">
            {slide.slide_markdown.replace(/#+.*\n/, '')}
          </div>
        </div>

        {/* Slide Footer */}
        <div className="flex items-center justify-between border-t border-[#1e2b42] pt-3 text-[11px] font-mono text-[#94a3b8] relative z-10">
          <span>Confidential — Series A Pitch</span>
          <span className="text-[#10b981]">Page {slide.slide_index} of 4</span>
        </div>
      </div>
    </div>
  );
};
