import { HeroHeader } from "@/components/HeroHeader";
import { FactoryStatus } from "@/components/FactoryStatus";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { CostTracker } from "@/components/CostTracker";
import { TokenSparklines } from "@/components/TokenSparklines";
import { CostOverTime } from "@/components/CostOverTime";
import { BuildHistory } from "@/components/BuildHistory";

export default function Page() {
  return (
    <main style={{ minHeight: "100vh", background: "#FFFFFF" }}>
      <HeroHeader />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <section>
            <SH n="01" t="Factory Status" />
            <FactoryStatus />
          </section>
          <section>
            <SH n="02" t="Architecture Flow" />
            <ArchitectureFlow />
          </section>
          <section>
            <SH n="03" t="API Cost Tracker" />
            <CostTracker />
          </section>
          <section>
            <SH n="04" t="Token Usage" />
            <TokenSparklines />
          </section>
          <section>
            <SH n="05" t="Cost Over Time" />
            <CostOverTime />
          </section>
          <section>
            <SH n="06" t="Build History" />
            <BuildHistory />
          </section>
        </div>
      </div>
    </main>
  );
}

function SH({ n, t }: { n: string; t: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20 }}>
      <span style={{ fontSize: 11, fontWeight: 600, color: "#10B981", letterSpacing: "0.1em", fontFamily: "var(--font-geist-mono), monospace" }}>{n}</span>
      <h2 style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.02em", color: "#09090B" }}>{t}</h2>
      <div style={{ flex: 1, height: 1, background: "#E4E4E7", marginLeft: 8 }} />
    </div>
  );
}
