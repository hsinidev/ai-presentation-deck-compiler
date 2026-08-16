pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS deck_projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    aspect_ratio TEXT CHECK(aspect_ratio IN ('16:9', '4:3')) DEFAULT '16:9',
    theme_name TEXT DEFAULT 'dark_modern',
    total_slides INTEGER DEFAULT 4,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS deck_slides (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES deck_projects(id) ON DELETE CASCADE,
    slide_index INTEGER NOT NULL,
    title TEXT NOT NULL,
    slide_markdown TEXT NOT NULL,
    presenter_notes TEXT,
    UNIQUE(project_id, slide_index)
);
"#;
