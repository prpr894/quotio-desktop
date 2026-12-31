// 首页「自动刷新」间隔。切换 tab 会卸载首页,所以选择要存到 localStorage。
export const AUTO_REFRESH_SECONDS = [0, 5, 10, 30, 60];
export const AUTO_REFRESH_STORAGE_KEY = "quotio.autoRefreshSec";

export function parseAutoRefreshSec(saved: string | null): number {
  const seconds = saved ? Number(saved) : Number.NaN;
  return AUTO_REFRESH_SECONDS.includes(seconds) ? seconds : 10;
}
