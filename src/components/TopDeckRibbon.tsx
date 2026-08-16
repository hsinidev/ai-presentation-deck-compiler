import React from 'react';
import { Presentation, Sliders, MonitorPlay, FileText, Download, Sparkles } from 'lucide-react';
import { DeckProject } from '../types/ipc';

interface TopDeckRibbonProps {
  project: DeckProject;
  onLaunchPresenter: () => void;
  onOpenAISettings: () => void;
}

export const TopDeckRibbon: React.FC<TopDeckRibbonProps> = ({
  project,
  onLaunchPresenter,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0c1018] border-b border-[#1e2b42] px-6 flex items-center justify-between shrink-0">
      {/* Left: Project Branding & Name */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#8b5cf6]/20 border border-[#8b5cf6]/50 flex items-center justify-center text-[#8b5cf6]">
          <Presentation className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">Obsidian Slide Deck Compiler</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#8b5cf6]/20 text-[#8b5cf6] border border-[#8b5cf6]/40">
              Marp / Typst Engine
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono truncate max-w-[360px]">
            {project.title}
          </p>
        </div>
      </div>

      {/* Center: Slide Details */}
      <div className="hidden lg:flex items-center gap-4 bg-[#05070a] px-4 py-2 rounded-lg border border-[#1e2b42] text-xs font-mono text-[#94a3b8]">
        <span>Format: <strong className="text-white">16:9 4K</strong></span>
        <span>•</span>
        <span>Theme: <strong className="text-[#06b6d4]">Dark Obsidian</strong></span>
        <span>•</span>
        <span>Total: <strong className="text-[#10b981]">{project.total_slides} Slides</strong></span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onLaunchPresenter}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-xs font-semibold rounded-lg shadow-lg shadow-violet-950/40 transition-all cursor-pointer active:scale-95"
        >
          <MonitorPlay className="w-4 h-4" />
          <span>Launch Presenter Mode</span>
        </button>

        <button
          onClick={() => alert(`Exported presentation deck to: C:/Presentations/Series_A_Pitch_2026.pdf & .pptx`)}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#141b29] hover:bg-[#1e2b42] text-[#94a3b8] hover:text-white text-xs font-semibold rounded-lg border border-[#1e2b42] transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export PDF / PPTX</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#141b29] hover:bg-[#1e2b42] text-[#94a3b8] hover:text-white rounded-lg border border-[#1e2b42] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
