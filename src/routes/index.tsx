import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import App from "@/App";
import { business } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${business.fullName} — ${business.tagline}` },
      { name: "description", content: `${business.tagline}. ${business.subHeading}.` },
      { property: "og:title", content: business.fullName },
      { property: "og:description", content: business.tagline },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Page,
});

function Page() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="min-h-screen bg-cream" />;
  return <App />;
}
