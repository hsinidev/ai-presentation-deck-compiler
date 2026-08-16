import { DeckOverviewData, DeckSlide, DeckProject } from '../types/ipc';

export const INITIAL_DECK_DATA: DeckOverviewData = {
  project: {
    id: 'proj_pitch_2026',
    title: 'Series A Investor Pitch 2026: Antigravity Desktop Engine',
    aspect_ratio: '16:9',
    theme_name: 'dark_modern',
    total_slides: 4,
  },
  slides: [
    {
      id: 'slide_1',
      slide_index: 1,
      title: 'Antigravity Desktop Engine',
      slide_markdown: '# Antigravity Desktop Engine\n\n### The Future of High-Performance Agentic Workstations\n\n- Zero recurring cloud database bills\n- Sub-millisecond local SQLite vector query\n- 100% On-Device Privacy Guaranteed',
      presenter_notes: 'Welcome investors. Today we present Antigravity — replacing slow web SaaS with blisteringly fast local desktop engines.',
    },
    {
      id: 'slide_2',
      slide_index: 2,
      title: 'The Problem with Cloud SaaS',
      slide_markdown: '## The Problem: The Hidden Cloud Tax\n\n- 💸 **$40k+/month** serverless compute bills\n- ⏳ **350ms+** transatlantic round-trip API latency\n- 🛡️ **PII Liability** storing customer records in public clouds\n- 📉 Network downtime paralyzes operations',
      presenter_notes: 'Highlight the massive margin compression enterprise companies suffer from ballooning AWS and OpenAI bills.',
    },
    {
      id: 'slide_3',
      slide_index: 3,
      title: 'The Architectural Breakthrough',
      slide_markdown: '## Architecture: Hybrid Local-First\n\n```rust\n// Zero-latency in-memory SQLite\nlet local_db = Connection::open_in_memory()?;\nlet result = local_db.execute_vector_search(query)?;\n```\n\n- ⚡ Native Rust Tauri v2 desktop host\n- 🖥️ 60fps GPU-accelerated WebView2 rendering\n- 🔄 Realtime bi-directional local sync',
      presenter_notes: 'Walk through our Rust Tauri v2 core benchmarks compared to traditional Electron apps.',
    },
    {
      id: 'slide_4',
      slide_index: 4,
      title: 'Unit Economics & Growth',
      slide_markdown: '## Financials: 88% Gross Margins\n\n- 🚀 **$2.4M ARR** growing 22% Month-over-Month\n- 💰 **$0.00 Server Cost per Active User**\n- 👥 **12,400+ Enterprise Teams** active daily\n- 🎯 Seeking $6.0M Series A for global developer ecosystem',
      presenter_notes: 'Close with our stellar unit economics and path to $10M ARR in the next 14 months.',
    },
  ],
};

export async function fetchDeckData(): Promise<DeckOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<DeckOverviewData>('fetch_deck_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_deck_data fallback:', e);
    }
  }
  return INITIAL_DECK_DATA;
}

export async function saveSlideContent(slideId: string, markdown: string): Promise<DeckOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<DeckOverviewData>('save_slide_content', { slideId, markdown });
    } catch (e) {
      console.warn('Tauri invoke save_slide_content fallback:', e);
    }
  }
  return {
    ...INITIAL_DECK_DATA,
    slides: INITIAL_DECK_DATA.slides.map((s) =>
      s.id === slideId ? { ...s, slide_markdown: markdown } : s
    ),
  };
}
