# Comprehensive User Guide & Technical Manual: AI Presentation Deck Compiler (`Prism Slide Artisan`)

Welcome to the comprehensive documentation manual for **Prism Slide Artisan** (Markdown-to-Slide Compilation, Pitch-Deck Layout Auto-Framing, Vector Icon & Chart Synthesis, and PPTX/PDF Presentation Workstation).

---

## 1. Executive Overview & Problem Solved

Creating professional executive pitch decks, conference presentations, and sales collateral in standard software (PowerPoint, Keynote) requires hours of tedious alignment, font pairing, color palette tweaking, and manual chart formatting.

**Prism Slide Artisan** transforms structured markdown notes into boardroom-ready slide decks with:
1. **Markdown-to-Slide AST Compiler**: Converts simple slide separators (`---`) and bullet lists into multi-column visual layouts.
2. **Auto-Framing Layout Synthesizer**: Automatically balances text density, visual hierarchy, and whitespace across slides.
3. **Dynamic Chart & Vector Icon Injector**: Compiles embedded markdown data tables into native, editable presentation charts (Bar, Donut, Line).
4. **Multi-Format Deck Export**: 1-click export to native editable `.pptx` (Microsoft PowerPoint) and pixel-perfect `.pdf` documents.

---

## 2. System Architecture & Slide Generation Flow

```mermaid
graph TD
    A["Slide Markdown Draft (Text, Bullets, Tables)"] --> B["Slide AST Parser & Section Splitter"]
    B --> C["Visual Hierarchy & Multi-Column Layout Synthesizer"]
    C --> D["Theme Styler & Vector Icon Injector"]
    D --> E["Embedded Data Table to Chart Converter"]
    E --> F["Deck Rendering Pipeline (Interactive Canvas)"]
    F --> G["Native PPTX & PDF Compilation Engine"]
    G --> H["React 19 Tri-Zone Slide Artisan Studio"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  PRISM SLIDE ARTISAN v2.0  [🟢 Deck: Series A Pitch] [📊 Slides: 12] [🎨 Theme: Obsidian Gold] |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: SLIDE THUMBS|  ZONE 2: SLIDE CANVAS & LIVE PREVIEW  |  ZONE 3: THEME & EXPORT OPTIONS |
|                      |                                       |                                 |
|  🖼️ [Slide Filmstrip]|  [Slide 3: Market Opportunity]        |  [Theme & Palette Selector]     |
|  • 1. Title Hook     |  +---------------------------------+  |  • Obsidian Gold (Executive)    |
|  • 2. The Problem    |  | $45B Total Addressable Market   |  |  • Silicon Blue (Tech SaaS)     |
|  • 3. Market TAM [⭐]|  |                                 |  |  • Nordic Frost (Minimalist)    |
|  • 4. Product Demo   |  |  [📊 TAM/SAM/SOM Donut Chart]   |                                 |
|  • 5. Financials     |  |                                 |  [Typography & Font Scaling]    |
|                      |  |  • 24% CAGR Growth              |  • Heading: Outfit / Inter      |
|  📝 [Markdown Source]|  |  • 12,000 Enterprise Buyers     |  • Body: Roboto Mono            |
|  # Market Size       |  +---------------------------------+  |                                 |
|  TAM: $45B           |                                       |  [⚡ 1-Click Export PPTX ]      |
|  ---                 |  [ Drag-and-Drop Column Re-ordering ] |  [ 📄 Download Presentation PDF]|
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS presentation_decks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    markdown_source TEXT NOT NULL,
    theme_name TEXT NOT NULL DEFAULT 'obsidian_gold',
    slide_count INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `compile_markdown_to_deck`| `{ markdown: String, theme: String }` | `DeckPreviewPayload` |
| `export_deck_to_pptx` | `{ deck_id: String, output_path: String }` | `Result<(), String>` |
| `export_deck_to_pdf` | `{ deck_id: String, output_path: String }` | `Result<(), String>` |
