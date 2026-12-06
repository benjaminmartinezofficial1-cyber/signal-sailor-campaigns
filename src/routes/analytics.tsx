import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics · OutboundOS" }, { name: "description", content: "Analytics in OutboundOS." }, { property: "og:title", content: "Analytics · OutboundOS" }, { property: "og:description", content: "Analytics in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Analytics" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Analytics will appear here.</Surface>
    </>
  );
}
