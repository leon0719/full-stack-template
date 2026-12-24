import { expect, it } from "vitest";
import { APP_VERSION, RELEASES } from "./releases";

const parts = (version: string) => version.split(".").map(Number);
const compare = (a: string, b: string) => {
  const [x, y] = [parts(a), parts(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

it("更新紀錄由新到舊，版號不重複、日期格式正確、每版都有內容", () => {
  expect(APP_VERSION).toBe(RELEASES[0].version);
  RELEASES.forEach((r, i) => {
    expect(r.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(r.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(r.added.length + r.improved.length).toBeGreaterThan(0);
    const older = RELEASES[i + 1];
    if (!older) return;
    expect(compare(r.version, older.version)).toBeGreaterThan(0);
    expect(r.date >= older.date).toBe(true);
  });
});
