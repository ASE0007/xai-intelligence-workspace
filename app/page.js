import Hero from "@/components/sections/Hero";
import InsightFlow from "@/components/sections/InsightFlow";
import DashboardPreview from "@/components/sections/DashboardPreview";
import SignatureInteraction from "@/components/sections/SignatureInteraction";

export default function Home() {
  return (
    <main>
      <Hero />
      <InsightFlow />
      <DashboardPreview />
      <SignatureInteraction />
      <footer className="border-t border-ink-line px-6 py-10 text-center text-xs text-paper/30">
        Xai — Intelligence Workspace. A frontend product prototype.
      </footer>
    </main>
  );
}
