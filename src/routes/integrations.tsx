import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/integrations")({
  head: () => ({ meta: [{ title: "Integrations · OutboundOS" }, { name: "description", content: "Integrations in OutboundOS." }, { property: "og:title", content: "Integrations · OutboundOS" }, { property: "og:description", content: "Integrations in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Integrations" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Integrations will appear here.</Surface>
    </>
  );
}
