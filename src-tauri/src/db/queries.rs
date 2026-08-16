use rusqlite::{params, Connection, Result};
use serde_json::Value;

pub fn get_deck_project_overview(conn: &Connection) -> Result<Value> {
    let mut proj_stmt = conn.prepare(
        "SELECT id, title, aspect_ratio, theme_name, total_slides FROM deck_projects LIMIT 1"
    )?;

    let proj = proj_stmt.query_row([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, String>(0)?,
            "title": r.get::<_, String>(1)?,
            "aspect_ratio": r.get::<_, String>(2)?,
            "theme_name": r.get::<_, String>(3)?,
            "total_slides": r.get::<_, i32>(4)?,
        }))
    })?;

    let mut slides_stmt = conn.prepare(
        "SELECT id, slide_index, title, slide_markdown, presenter_notes FROM deck_slides ORDER BY slide_index ASC"
    )?;

    let slides = slides_stmt
        .query_map([], |r| {
            Ok(serde_json::json!({
                "id": r.get::<_, String>(0)?,
                "slide_index": r.get::<_, i32>(1)?,
                "title": r.get::<_, String>(2)?,
                "slide_markdown": r.get::<_, String>(3)?,
                "presenter_notes": r.get::<_, Option<String>>(4)?.unwrap_or_default(),
            }))
        })?
        .collect::<Result<Vec<Value>, _>>()?;

    Ok(serde_json::json!({
        "project": proj,
        "slides": slides,
    }))
}

pub fn update_slide_markdown(conn: &Connection, slide_id: &str, markdown: &str) -> Result<()> {
    conn.execute(
        "UPDATE deck_slides SET slide_markdown = ?1 WHERE id = ?2",
        params![markdown, slide_id],
    )?;
    Ok(())
}
