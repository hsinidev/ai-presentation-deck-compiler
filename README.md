# Deck Slate — AI Presentation Deck & Typst Slide Compiler

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-47-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Technical slide deck compiler that converts structured markdown into stunning, typography-perfect presentation PDFs and interactive web slides using in-process Typst.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/47-ai-presentation-deck-compiler/issues)

</div>

---

## ⚡ Overview

**Deck Slate — AI Presentation Deck & Typst Slide Compiler (`47-ai-presentation-deck-compiler`)** is an enterprise-grade desktop automation application designed for **Sales Engineering, Executive Briefings, Markdown-to-Slides & Typst Engine**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Deck Slate (Presentation Slide Grid & Academic Typography)
- **Base Canvas (`bg-base`)**: `#060608` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#0d0d12` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#475569` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- ⚡ Sub-Second Slide Compilation: Compiles 30-slide pitch decks to crisp vector PDF in under 400ms via Typst.
- 📝 Markdown-Native Workflow: Author slides using simple headers, bullet points, code blocks, and math equations.
- 🎨 Enterprise Design Systems: Pre-configured corporate themes (Dark Executive, Clean Academic, Modern Tech).
- 🤖 AI Slide Content Expander: Expands brief talking points into structured speaker notes and executive takeaways.
- 📦 Standalone Offline Studio: Zero cloud presentation lock-in; runs entirely locally on Windows.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `presentation_decks` | Deck titles, target audience, slide themes, aspect ratios (16:9), and slide counts |
| `deck_slides` | Slide numbers, slide titles, markdown body contents, speaker notes, and layout templates |
| `slide_assets` | Embedded images, charts, vector diagrams, and company branding logos |
| `compiled_exports` | Exported PDF paths, web presentation bundles, and compilation benchmark durations |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_presentation_data` | Loads presentation deck overview, slide outlines, and visual themes |
| `save_slide_markdown` | Updates slide content and recalculates Typst layout previews |
| `compile_presentation_pdf` | Compiles vector PDF presentation using native in-process Typst engine |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/47-ai-presentation-deck-compiler/dist/
├── desktop/
│   └── 47-ai-presentation-deck-compiler.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/47-ai-presentation-deck-compiler dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/47-ai-presentation-deck-compiler tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/47-ai-presentation-deck-compiler build
# Output will be located in apps/47-ai-presentation-deck-compiler/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/47-ai-presentation-deck-compiler exec tauri build --no-bundle
# Output standalone executable will be located in apps/47-ai-presentation-deck-compiler/dist/desktop/47-ai-presentation-deck-compiler.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/47-ai-presentation-deck-compiler](https://github.com/hsinidev/47-ai-presentation-deck-compiler)
- **License**: MIT License — Free for commercial and private use.
