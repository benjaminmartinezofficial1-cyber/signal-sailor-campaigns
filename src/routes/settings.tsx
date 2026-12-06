import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · OutboundOS" }, { name: "description", content: "Settings in OutboundOS." }, { property: "og:title", content: "Settings · OutboundOS" }, { property: "og:description", content: "Settings in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Settings" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Settings will appear here.</Surface>
    </>
  );
}
