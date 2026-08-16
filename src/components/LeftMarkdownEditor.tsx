import React from 'react';
import { Code, FileText, Layers, Sparkles } from 'lucide-react';
import { DeckSlide } from '../types/ipc';

interface LeftMarkdownEditorProps {
  slides: DeckSlide[];
  selectedSlideId: string;
  onSelectSlide: (id: string) => void;
  markdownContent: string;
  onChangeMarkdown: (val: string) => void;
}

export const LeftMarkdownEditor: React.FC<LeftMarkdownEditorProps> = ({
  slides,
  selectedSlideId,
  onSelectSlide,
  markdownContent,
  onChangeMarkdown,
}) => {
  return (
    <div className="w-[480px] bg-[#0c1018] border-r border-[#1e2b42] flex flex-col shrink-0">
      {/* Slide Navigation Thumbnails */}
      <div className="p-4 border-b border-[#1e2b42] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#8b5cf6]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Slide Outline & MD Editor</h2>
        </div>
        <span className="text-xs font-mono text-[#94a3b8]">{slides.length} Slides</span>
      </div>

      {/* Slide Selection Buttons */}
      <div className="p-3 bg-[#05070a] border-b border-[#1e2b42] flex items-center gap-2 overflow-x-auto">
        {slides.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelectSlide(s.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
              s.id === selectedSlideId
                ? 'bg-[#8b5cf6] text-white font-bold shadow-md shadow-violet-950/30'
                : 'bg-[#141b29] text-[#94a3b8] hover:text-white border border-[#1e2b42]'
            }`}
          >
            Slide {s.slide_index}
          </button>
        ))}
      </div>

      {/* Markdown Code Area */}
      <div className="flex-1 flex flex-col p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-[#94a3b8]">
          <div className="flex items-center gap-1.5">
            <Code className="w-3.5 h-3.5 text-[#06b6d4]" />
            <span>Marp Markdown Source</span>
          </div>
          <span className="text-[#10b981]">Auto-Compiling (14ms)</span>
        </div>

        <textarea
          value={markdownContent}
          onChange={(e) => onChangeMarkdown(e.target.value)}
          className="flex-1 w-full bg-[#05070a] border border-[#1e2b42] rounded-xl p-4 text-xs font-mono text-white resize-none focus:outline-none focus:border-[#8b5cf6] leading-relaxed selection:bg-[#8b5cf6]/30"
          placeholder="Type slide markdown here..."
        />
      </div>
    </div>
  );
};
