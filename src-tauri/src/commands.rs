use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_deck_data(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_deck_project_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn save_slide_content(
    slide_id: String,
    markdown: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::update_slide_markdown(&conn, &slide_id, &markdown).map_err(|e| e.to_string())?;
    crate::db::queries::get_deck_project_overview(&conn).map_err(|e| e.to_string())
}
