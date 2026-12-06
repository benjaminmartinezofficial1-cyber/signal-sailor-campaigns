import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Help · OutboundOS" }, { name: "description", content: "Help in OutboundOS." }, { property: "og:title", content: "Help · OutboundOS" }, { property: "og:description", content: "Help in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Help" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Help will appear here.</Surface>
    </>
  );
}
