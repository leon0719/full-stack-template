export interface Release {
  version: string;
  /** 上線日期 YYYY-MM-DD */
  date: string;
  /** 新功能 */
  added: readonly string[];
  /** 改善與修正 */
  improved: readonly string[];
}

/**
 * 更新紀錄，新的在最上面；第一筆就是網站顯示的版本號。
 * 寫給使用者看：只寫用得到的改變，不寫技術細節與安全性修補的內容。
 * 版號：有新功能加中間那碼（1.0.0 → 1.1.0），只有改善與修正加最後一碼（1.0.0 → 1.0.1）。
 */
export const RELEASES: readonly [Release, ...Release[]] = [
  // 範例：從模板建立專案後，改成專案自己的第一版
  {
    version: "1.0.0",
    date: "2026-12-24",
    added: ["系統上線"],
    improved: [],
  },
];

export const APP_VERSION = RELEASES[0].version;
