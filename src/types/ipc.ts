export interface DeckProject {
  id: string;
  title: string;
  aspect_ratio: string;
  theme_name: string;
  total_slides: number;
}

export interface DeckSlide {
  id: string;
  slide_index: number;
  title: string;
  slide_markdown: string;
  presenter_notes: string;
}

export interface DeckOverviewData {
  project: DeckProject;
  slides: DeckSlide[];
}
