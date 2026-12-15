import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { pageHead } from "@/components/garden/PageShell";
import { LegalPage } from "@/components/garden/LegalPage";
export const Route = createFileRoute("/cookies")({
  staticData: { sitemap: true },
  head: () => pageHead(site.legal.cookies.title, site.legal.cookies.intro, "/cookies"),
  component: Page,
});
function Page() { return <LegalPage kind="cookies" />; }
