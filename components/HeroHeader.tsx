"use client";
import { useEffect, useState } from "react";
import { Factory } from "lucide-react";

export function HeroHeader() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }));
    tick();
    const i = setInterval(tick, 10000);
    return () => clearInterval(i);
  }, []);

  return (
    <header style={{
      borderBottom: "1px solid #E4E4E7",
      padding: "0 40px",
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(12px)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 3px rgba(16,185,129,0.12)" }}>
          <Factory size={15} color="#fff" />
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>Agent Factory</span>
            <span style={{ background: "rgba(16,185,129,0.07)", color: "#10B981", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 4, padding: "1px 7px", fontSize: 10, fontWeight: 700, letterSpacing: "0.06em" }}>DASHBOARD</span>
          </div>
          <span style={{ fontSize: 11, color: "#71717A" }}>All systems operational</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 12, color: "#71717A", fontFamily: "var(--font-geist-mono), monospace" }}>{time}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981", animation: "pulse-glow 2s ease-in-out infinite" }} />
          <span style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}>Live</span>
        </div>
      </div>
    </header>
  );
}
