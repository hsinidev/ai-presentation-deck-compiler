import { useState, useEffect } from 'react';
import { TopDeckRibbon } from './components/TopDeckRibbon';
import { LeftMarkdownEditor } from './components/LeftMarkdownEditor';
import { CenterSlideCanvas } from './components/CenterSlideCanvas';
import { RightPresenterNotes } from './components/RightPresenterNotes';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { DeckOverviewData } from './types/ipc';
import {
  fetchDeckData,
  saveSlideContent,
  INITIAL_DECK_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<DeckOverviewData>(INITIAL_DECK_DATA);
  const [selectedSlideId, setSelectedSlideId] = useState<string>(
    INITIAL_DECK_DATA.slides[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchDeckData().then((res) => {
      if (res && res.slides && res.slides.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedSlide =
    data.slides.find((s) => s.id === selectedSlideId) || data.slides[0];

  const handleChangeMarkdown = async (val: string) => {
    const updated = await saveSlideContent(selectedSlideId, val);
    setData(updated);
  };

  const handleLaunchPresenter = () => {
    alert('Launched dual-screen presenter mode on secondary monitor (1920x1080 @ 60Hz) with synchronized teleprompter.');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#05070a] text-[#f8fafc] overflow-hidden select-none">
      {/* Top Ribbon */}
      <TopDeckRibbon
        project={data.project}
        onLaunchPresenter={handleLaunchPresenter}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Slide Outline & Markdown Editor */}
        <LeftMarkdownEditor
          slides={data.slides}
          selectedSlideId={selectedSlideId}
          onSelectSlide={(id) => setSelectedSlideId(id)}
          markdownContent={selectedSlide.slide_markdown}
          onChangeMarkdown={handleChangeMarkdown}
        />

        {/* Center: 16:9 Live Vector Slide Canvas */}
        <CenterSlideCanvas slide={selectedSlide} />

        {/* Right: Speaker Teleprompter & AI Coach */}
        <RightPresenterNotes slide={selectedSlide} />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
