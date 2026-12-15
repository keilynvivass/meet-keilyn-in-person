import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { pageHead } from "@/components/garden/PageShell";
import { LegalPage } from "@/components/garden/LegalPage";
export const Route = createFileRoute("/terminos")({
  staticData: { sitemap: true },
  head: () => pageHead(site.legal.terms.title, site.legal.terms.intro, "/terminos"),
  component: Page,
});
function Page() { return <LegalPage kind="terms" />; }
