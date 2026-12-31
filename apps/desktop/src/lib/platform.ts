// Windows 主窗口使用系统原生标题栏(见 src-tauri/tauri.windows.conf.json);
// 其它平台仍是无边框窗口 + 网页自绘的窗口按钮。
export const usesNativeTitlebar =
  "__TAURI_INTERNALS__" in window && navigator.userAgent.includes("Windows");
