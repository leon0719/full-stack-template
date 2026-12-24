import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
  useRouter: () => ({ history: { canGoBack: () => false } }),
}));

import { ChangelogPage } from "@/pages/changelog";
import { APP_VERSION, RELEASES } from "@/shared/config";

it("列出每個版本，只有最新的標示為目前版本", () => {
  render(<ChangelogPage />);
  expect(screen.getByRole("heading", { level: 1, name: "更新紀錄" })).toBeInTheDocument();
  const versions = screen.getAllByRole("heading", { level: 2 });
  expect(versions).toHaveLength(RELEASES.length);
  expect(versions[0]).toHaveTextContent(`v${APP_VERSION}`);
  expect(versions[0].parentElement).toHaveTextContent("目前版本");
  expect(screen.getAllByText("目前版本")).toHaveLength(1);
});
