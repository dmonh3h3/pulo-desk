use tauri::{AppHandle, Manager, Size, WebviewWindow};

const COLLAPSED_WIDTH: f64 = 240.0;
const COLLAPSED_HEIGHT: f64 = 44.0;

#[tauri::command]
pub async fn set_notch_expanded(
    app: AppHandle,
    expanded: bool,
) -> Result<(), String> {
    let window = app
        .get_webview_window("main")
        .ok_or("Main window not found")?;

    let (width, height) = if expanded {
        (520.0, 320.0)
    } else {
        (COLLAPSED_WIDTH, COLLAPSED_HEIGHT)
    };

    window
        .set_size(Size::Logical(
            tauri::LogicalSize::new(width, height),
        ))
        .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
pub fn get_notch_state(
    window: WebviewWindow,
) -> Result<bool, String> {
    let size = window
        .inner_size()
        .map_err(|e| e.to_string())?;

    let scale = window
        .scale_factor()
        .map_err(|e| e.to_string())?;

    let logical = size.to_logical::<f64>(scale);

    Ok(logical.width > COLLAPSED_WIDTH)
}