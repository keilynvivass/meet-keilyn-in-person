import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { pageHead } from "@/components/garden/PageShell";
import { LegalPage } from "@/components/garden/LegalPage";
export const Route = createFileRoute("/privacidad")({
  staticData: { sitemap: true },
  head: () => pageHead(site.legal.privacy.title, site.legal.privacy.intro, "/privacidad"),
  component: Page,
});
function Page() { return <LegalPage kind="privacy" />; }
