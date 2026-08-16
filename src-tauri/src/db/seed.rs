use rusqlite::{params, Connection, Result};

pub fn seed_initial_deck_project(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM deck_projects")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    conn.execute(
        "INSERT INTO deck_projects (id, title, aspect_ratio, theme_name, total_slides) VALUES (?1, ?2, ?3, ?4, ?5)",
        params![
            "proj_pitch_2026",
            "Series A Investor Pitch 2026: Antigravity Desktop Engine",
            "16:9",
            "dark_modern",
            4
        ],
    )?;

    let slides = vec![
        (
            "slide_1",
            "proj_pitch_2026",
            1,
            "Antigravity Desktop Engine",
            "# Antigravity Desktop Engine\n\n### The Future of High-Performance Agentic Workstations\n\n- Zero recurring cloud database bills\n- Sub-millisecond local SQLite vector query\n- 100% On-Device Privacy Guaranteed",
            "Welcome investors. Today we present Antigravity — replacing slow web SaaS with blisteringly fast local desktop engines."
        ),
        (
            "slide_2",
            "proj_pitch_2026",
            2,
            "The Problem with Cloud SaaS",
            "## The Problem: The Hidden Cloud Tax\n\n- 💸 **$40k+/month** serverless compute bills\n- ⏳ **350ms+** transatlantic round-trip API latency\n- 🛡️ **PII Liability** storing customer records in public clouds\n- 📉 Network downtime paralyzes operations",
            "Highlight the massive margin compression enterprise companies suffer from ballooning AWS and OpenAI bills."
        ),
        (
            "slide_3",
            "proj_pitch_2026",
            3,
            "The Architectural Breakthrough",
            "## Architecture: Hybrid Local-First\n\n```rust\n// Zero-latency in-memory SQLite\nlet local_db = Connection::open_in_memory()?;\nlet result = local_db.execute_vector_search(query)?;\n```\n\n- ⚡ Native Rust Tauri v2 desktop host\n- 🖥️ 60fps GPU-accelerated WebView2 rendering\n- 🔄 Realtime bi-directional local sync",
            "Walk through our Rust Tauri v2 core benchmarks compared to traditional Electron apps."
        ),
        (
            "slide_4",
            "proj_pitch_2026",
            4,
            "Unit Economics & Growth",
            "## Financials: 88% Gross Margins\n\n- 🚀 **$2.4M ARR** growing 22% Month-over-Month\n- 💰 **$0.00 Server Cost per Active User**\n- 👥 **12,400+ Enterprise Teams** active daily\n- 🎯 Seeking $6.0M Series A for global developer ecosystem",
            "Close with our stellar unit economics and path to $10M ARR in the next 14 months."
        ),
    ];

    for (id, pid, idx, title, md, notes) in slides {
        conn.execute(
            "INSERT INTO deck_slides (id, project_id, slide_index, title, slide_markdown, presenter_notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![id, pid, idx, title, md, notes],
        )?;
    }

    Ok(())
}
