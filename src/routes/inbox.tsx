import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/inbox")({
  head: () => ({ meta: [{ title: "Inbox · OutboundOS" }, { name: "description", content: "Inbox in OutboundOS." }, { property: "og:title", content: "Inbox · OutboundOS" }, { property: "og:description", content: "Inbox in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Inbox" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Inbox will appear here.</Surface>
    </>
  );
}
