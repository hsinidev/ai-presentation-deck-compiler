# AI Presentation Deck Compiler & Marp Studio (`47-ai-presentation-deck-compiler`)

**Application ID**: `47`  
**Domain**: Presentation Engineering, Markdown-to-Slide Compilation, Pitch Decks & PPTX / PDF Generation  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Obsidian Slide (Markdown Presentation & Visual Deck Studio)"
Designed to feel like a modern minimalist keynote studio for founders and technical speakers, featuring obsidian glass surfaces, crisp platinum typography, live 16:9 slide previews with smooth transition carousels, and dual-screen presenter teleprompters.

- **Primary Color Palette**:
  - `bg-base`: `#05070a` (Deep Slide Obsidian)
  - `surface-deck`: `#0c1018` (Dark Studio Canvas)
  - `surface-card`: `#141b29` (Elevated Slide Thumbnail & Theme Card)
  - `accent-violet`: `#8b5cf6` (Primary Presentation Accent)
  - `accent-cyan`: `#06b6d4` (Slide Directive Tag Glow)
  - `accent-emerald`: `#10b981` (Presenter Mode Active Green)
  - `border-deck`: `#1e2b42` (Subtle 1px Grid Border)
  - `text-primary`: `#f8fafc` (Pure White)
  - `text-secondary`: `#94a3b8` (Muted Platinum Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Slide Font: `JetBrains Mono` (for Marp directives `<!-- theme: dark -->`, slide delimiters `---`, and presenter notes `Note: Focus on Q3 revenue`)
  - Slide Format Badges: Aspect ratio pills (`16:9 WIDESCREEN`, `4K ULTRA HD`, `4:3 STANDARD`)

- **Window Layout & Structure (Slide Studio & Presenter Deck)**:
  - **Zone 1 (Top Slide Deck Ribbon & Export Bar - 72px fixed)**:
    - Active Presentation: `Series_A_Investor_Pitch_2026.md` (12 Slides, Estimated Talk Time: 8 mins).
    - Deck Format: `16:9 Widescreen (3840x2160)`, Theme (`Dark Modern Minimalist`), Transition (`Fade Smooth`).
    - Quick Action: `⚡ Auto-Generate Deck from Pitch Outline`, `📽️ Launch Dual-Screen Presenter Mode`, `💾 Export to Vector PDF / PowerPoint PPTX`.
  - **Zone 2 (Left Markdown Editor & Slide Navigation - 460px fixed)**:
    - Monaco / CodeMirror Slide Editor: Supports Markdown, Marp directives, Mermaid diagrams, and math LaTeX syntax (`$E = mc^2$`).
    - Slide Outline Thumbnail Strip: Reorderable drag-and-drop slide cards.
  - **Zone 3 (Right Live 16:9 Slide Canvas & Presenter Notes - Fluid Flex-1)**:
    - High-Resolution Live Slide Canvas: Pixel-perfect vector rendering matching exported PDF quality.
    - Presenter Notes & Teleprompter Drawer: Live speaker notes synced to the current active slide with elapsed timer.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Creating professional slide decks in PowerPoint or Google Slides takes hours of tedious manual box-aligning, font resizing, and formatting. Developers and founders prefer writing in Markdown, but standard tools lack beautiful typography, PPTX compatibility, and seamless presenter mode.

### Operational Solution
A native desktop presentation studio that compiles Markdown slide decks using in-process Marp / Typst engines in Rust (`< 350ms`), renders crisp 4K vector SVG previews, exports editable PowerPoint `.pptx` and vector `.pdf` files, and includes a dual-monitor presenter console.

```mermaid
graph TD
    A["Slide Deck Markdown (Marp / Typst Syntax)"] --> B["Rust AST Parser & Directive Processor"]
    B --> C["Mermaid Diagram & LaTeX Math Formatter"]
    C --> D["In-Process Vector Compiler (Typst / Marp Core)"]
    D --> E["Local SQLite Slide Project DB"]
    E --> F["React 19 16:9 Live Vector Slide Canvas"]
    F -->|"1-Click Export"| G["Editable PowerPoint PPTX & Vector PDF"]
    F -->|"Presenter Mode"| H["Dual-Monitor Teleprompter & Slide Remote"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: slide_deck.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS deck_projects (
    id TEXT PRIMARY KEY,                       -- UUID v4
    title TEXT NOT NULL,                       -- e.g. "Series A Pitch Deck"
    aspect_ratio TEXT CHECK(aspect_ratio IN ('16:9', '4:3')) DEFAULT '16:9',
    theme_name TEXT DEFAULT 'dark_modern',
    raw_markdown TEXT NOT NULL,
    total_slides INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS deck_slides (
    id TEXT PRIMARY KEY,                       -- UUID v4
    project_id TEXT NOT NULL REFERENCES deck_projects(id) ON DELETE CASCADE,
    slide_index INTEGER NOT NULL,
    slide_markdown TEXT NOT NULL,
    presenter_notes TEXT,
    rendered_svg_cache TEXT,
    UNIQUE(project_id, slide_index)
);

CREATE TABLE IF NOT EXISTS slide_assets (
    id TEXT PRIMARY KEY,                       -- UUID v4
    project_id TEXT NOT NULL REFERENCES deck_projects(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    media_type TEXT CHECK(media_type IN ('image', 'svg', 'video')) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_slides_project ON deck_slides(project_id, slide_index ASC);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct SlideRenderDTO {
    pub slide_index: u32,
    pub svg_content: String,
    pub presenter_notes: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct DeckCompileResultDTO {
    pub total_slides: u32,
    pub estimated_duration_mins: u32,
    pub slides: Vec<SlideRenderDTO>,
}

#[command]
pub async fn compile_markdown_deck(project_id: String, markdown: String) -> Result<DeckCompileResultDTO, String> {
    // Splits slides by '---', parses Marp directives, and compiles SVGs in Rust
    Ok(DeckCompileResultDTO {
        total_slides: 12,
        estimated_duration_mins: 8,
        slides: vec![],
    })
}

#[command]
pub async fn export_deck_to_pdf(project_id: String, output_path: String) -> Result<String, String> {
    // Compiles deck into print-ready vector PDF using Typst in < 400ms
    Ok(output_path)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface SlideRender {
  slide_index: number;
  svg_content: string;
  presenter_notes: string | null;
}

export interface DeckCompileResult {
  total_slides: number;
  estimated_duration_mins: number;
  slides: SlideRender[];
}
```

---

## 🌐 5. External APIs, Document Compilers & Slide Engines

| Technology | Implementation | Details |
| :--- | :--- | :--- |
| **Typst Slide Engine** | `typst` Rust Crate | Ultra-fast vector PDF slide compilation in `< 350 ms` |
| **Marp Slide Syntax** | Custom Rust AST Lexer | Supports `<!-- theme: ... -->`, `<!-- paginate: true -->` directives |
| **PowerPoint Exporter** | Native Rust OpenXML (`zip` crate) | Generates valid `.pptx` presentations |
| **Mermaid Diagram Engine** | In-Process Web Worker | Compiles flowchart and architecture diagrams to SVG |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [Marp: Markdown Presentation Ecosystem](https://marp.app/) - *Slide directives & themes*
- [Typst Slide Presentation Templates](https://typst.app/universe/package/polylux) - *Vector slide layout*
- [OpenXML PresentationML Reference](https://learn.microsoft.com/en-us/office/open-xml/presentation/) - *PPTX file structure*

### Reference GitHub Repositories
- [marp-team/marp-core](https://github.com/marp-team/marp-core) - *Marp core parser*
- [typst/typst](https://github.com/typst/typst) - *Typst typesetting compiler*

### Realistic Markdown Slide Mock Payload (`test_data/slide_deck.json`)
```json
{
  "deck_title": "Antigravity: The 50-App Desktop Monorepo Suite",
  "slide_count": 12,
  "sample_slide_markdown": "---\n<!-- theme: dark_modern -->\n<!-- paginate: true -->\n\n# Why Desktop Won in 2026\n\n- **Zero Cloud Costs**: All SQLite and vector search runs locally on the user's CPU\n- **Sub-50ms Latency**: Native Rust backend with zero network latency bottlenecks\n- **100% Data Privacy**: Customer PII never leaves the local workstation\n\n```rust\n// Compiled with sccache and Cargo Workspaces\nlet result = local_db.query_fast();\n```\n\nNote: Emphasize the massive margin improvements from eliminating recurring cloud server bills.",
  "render_benchmark": {
    "slides_compiled": 12,
    "elapsed_time_ms": 340,
    "output_format": "16:9 4K Vector SVG"
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: High-Speed Markdown & Marp Parser in Rust**:
  - Parse slide delimiters (`---`), headers, code blocks, and slide directives.
  - Compile slides into crisp vector SVG representations in `< 350 ms`.
- [ ] **Phase 2: Typst PDF & PowerPoint PPTX Exporter**:
  - Generate print-ready vector PDF decks with embedded fonts.
  - Export editable `.pptx` files compatible with Microsoft PowerPoint and Keynote.
- [ ] **Phase 3: Obsidian Slide React 19 Frontend**:
  - Build split-view slide studio with live 16:9 canvas preview.
  - Design drag-and-drop thumbnail strip with visual slide reordering.
- [ ] **Phase 4: Dual-Screen Presenter Mode**:
  - Launch dedicated presenter window with live clock, talk timer, next slide preview, and teleprompter notes.
- [ ] **Phase 5: AI Slide Deck Synthesizer**:
  - Turn raw pitch outlines or document summaries into formatted 10-slide decks with 1 click.
- [ ] **Phase 6: Theme Customizer & Export Vault**:
  - Support custom corporate color palettes, brand logos, and slide fonts.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Deck Compilation Speed**: 20-slide presentation compiled to vector PDF in `< 400 ms`.
- **Memory Footprint**: `< 48 MB` RAM in active presentation session.
- **PPTX Fidelity**: 100% valid PresentationML markup opening cleanly in PowerPoint without repair prompts.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/47-ai-presentation-deck-compiler/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`47-ai-presentation-deck-compiler.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
