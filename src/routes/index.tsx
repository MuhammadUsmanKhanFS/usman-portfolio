import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider } from "@/components/portfolio/language";
import { Portfolio } from "@/components/portfolio/portfolio";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}
