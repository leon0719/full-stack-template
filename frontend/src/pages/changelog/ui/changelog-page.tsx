import { useTranslation } from "react-i18next";
import { RELEASES } from "@/shared/config";
import { formatDate } from "@/shared/lib";
import { Badge, Card, CardContent, PageHeader } from "@/shared/ui";

const k = "pages.changelog" as const;

/** 更新紀錄；內容只有中文，在 shared/config/releases.ts 維護 */
export function ChangelogPage() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <PageHeader title={t(`${k}.title`)} backTo="/" />
      <div className="flex flex-col gap-4">
        {RELEASES.map((release, i) => (
          <Card key={release.version}>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold tabular-nums">v{release.version}</h2>
                {i === 0 && <Badge>{t(`${k}.current`)}</Badge>}
                <time dateTime={release.date} className="ml-auto text-sm text-muted-foreground">
                  {formatDate(release.date)}
                </time>
              </div>
              {(["added", "improved"] as const).map(
                (kind) =>
                  release[kind].length > 0 && (
                    <section key={kind} className="mt-3">
                      <h3 className="text-sm font-medium text-muted-foreground">
                        {t(`${k}.${kind}`)}
                      </h3>
                      <ul lang="zh-Hant" className="mt-1 list-disc space-y-1 pl-5 text-sm">
                        {release[kind].map((text) => (
                          <li key={text}>{text}</li>
                        ))}
                      </ul>
                    </section>
                  ),
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
