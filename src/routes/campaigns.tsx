import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/campaigns")({
  head: () => ({ meta: [{ title: "Campaigns · OutboundOS" }, { name: "description", content: "Campaigns in OutboundOS." }, { property: "og:title", content: "Campaigns · OutboundOS" }, { property: "og:description", content: "Campaigns in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Campaigns" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Campaigns will appear here.</Surface>
    </>
  );
}
