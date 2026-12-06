import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Surface } from "@/components/app/primitives";

export const Route = createFileRoute("/email-accounts")({
  head: () => ({ meta: [{ title: "Email Accounts · OutboundOS" }, { name: "description", content: "Email Accounts in OutboundOS." }, { property: "og:title", content: "Email Accounts · OutboundOS" }, { property: "og:description", content: "Email Accounts in OutboundOS." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="Email Accounts" desc="This view is coming next in the OutboundOS demo." />
      <Surface className="p-8 text-sm text-muted-foreground">Demo content for Email Accounts will appear here.</Surface>
    </>
  );
}
