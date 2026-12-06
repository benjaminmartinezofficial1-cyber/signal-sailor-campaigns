import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/ai-studio")({
  head: () => ({ meta: [{ title: "Ai Studio · OutboundOS" }, { name: "description", content: "Ai Studio in OutboundOS." }, { property: "og:title", content: "Ai Studio · OutboundOS" }, { property: "og:description", content: "Ai Studio in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Ai Studio" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Ai Studio will appear here.</Surface>
    </>
  );
}
