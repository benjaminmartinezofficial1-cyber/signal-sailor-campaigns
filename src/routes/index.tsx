import { createFileRoute } from "@tanstack/react-router";
import { KpiCard, PageIntro, Surface, SectionHead, StatusPill, ProgressBar } from "@/components/app/primitives";
import { campaigns } from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Overview · OutboundOS" }, { name: "description", content: "AI-powered cold email performance overview." }, { property: "og:title", content: "Overview · OutboundOS" }, { property: "og:description", content: "AI-powered cold email performance overview." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Index,
});

function Index() {
  return (
    <>
      <PageIntro title="Good morning, Maya" desc="Replies are up 1.2 pts this month — RevOps Series B is your strongest campaign." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Emails sent" value="24,860" delta={12.4} spark={[4, 6, 5, 8, 7, 9, 11]} />
        <KpiCard label="Open rate" value="62.4%" delta={3.1} spark={[5, 5, 6, 6, 7, 6, 8]} />
        <KpiCard label="Reply rate" value="8.7%" delta={1.2} spark={[3, 4, 4, 5, 5, 6, 7]} />
        <KpiCard label="Meetings booked" value="146" delta={18} spark={[2, 3, 5, 4, 6, 8, 9]} />
      </div>
      <Surface className="mt-6 pb-2">
        <SectionHead title="Campaigns in motion" desc="Demo data" />
        <div className="mt-3 divide-y">
          {campaigns.slice(0, 6).map((c) => (
            <div key={c.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 sm:grid-cols-[minmax(0,2fr)_auto_80px_80px_140px]">
              <p className="truncate text-sm font-medium">{c.name}</p>
              <StatusPill status={c.status} />
              <p className="hidden text-sm tabular sm:block">{c.openRate}%</p>
              <p className="hidden text-sm tabular sm:block">{c.replyRate}%</p>
              <div className="hidden sm:block"><ProgressBar value={c.progress} /></div>
            </div>
          ))}
        </div>
      </Surface>
    </>
  );
}
