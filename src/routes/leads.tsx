import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/leads")({
  head: () => ({ meta: [{ title: "Leads · OutboundOS" }, { name: "description", content: "Leads in OutboundOS." }, { property: "og:title", content: "Leads · OutboundOS" }, { property: "og:description", content: "Leads in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Leads" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Leads will appear here.</Surface>
    </>
  );
}
