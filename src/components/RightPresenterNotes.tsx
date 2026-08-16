import React from 'react';
import { Mic, Clock, Sparkles, Send, Bot } from 'lucide-react';
import { DeckSlide } from '../types/ipc';

interface RightPresenterNotesProps {
  slide: DeckSlide;
}

export const RightPresenterNotes: React.FC<RightPresenterNotesProps> = ({ slide }) => {
  return (
    <div className="w-[380px] bg-[#0c1018] border-l border-[#1e2b42] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Presenter Teleprompter Notes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#8b5cf6]">
            <Mic className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Speaker Teleprompter Notes</h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#10b981]">
            <Clock className="w-3.5 h-3.5" />
            <span>02:15 Est.</span>
          </div>
        </div>

        <div className="p-4 bg-[#141b29] border border-[#1e2b42] rounded-xl space-y-2 text-xs leading-relaxed text-[#cbd5e1]">
          <p>{slide.presenter_notes}</p>
        </div>
      </div>

      {/* AI Slide Coach Assistant */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#06b6d4]">
          <Bot className="w-4 h-4" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">AI Pitch Delivery Coach</h4>
        </div>

        <div className="p-4 bg-[#141b29] border border-[#1e2b42] rounded-xl space-y-2 text-xs text-[#94a3b8]">
          <p>💡 <strong className="text-white">Delivery Tip:</strong> Maintain steady pace when quoting unit economics. Emphasize the $0.00 cloud server cost as the key differentiator.</p>
        </div>
      </div>
    </div>
  );
};
