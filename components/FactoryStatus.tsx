"use client";
import { motion } from "framer-motion";
import { Wrench, Plug, Key, Bot } from "lucide-react";

const stats = [
  { icon: Wrench, label: "Skills", value: 9, max: 12, color: "#10B981", sub: "Active skills loaded" },
  { icon: Plug, label: "MCPs", value: 3, max: 5, color: "#6366F1", sub: "Servers connected" },
  { icon: Key, label: "API Keys", value: 4, max: 6, color: "#F59E0B", sub: "Keys configured" },
  { icon: Bot, label: "Bot", value: -1, max: 1, color: "#10B981", sub: "Telegram active", isLive: true },
];

export function FactoryStatus() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {stats.map((s, i) => {
        const pct = s.isLive ? 100 : (s.value / s.max) * 100;
        return (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, type: "spring", stiffness: 300, damping: 30 }}
            style={{ border: "1px solid #E4E4E7", borderRadius: 12, padding: "22px 24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(0,0,0,0.03)", transition: "box-shadow 0.2s, border-color 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)"; e.currentTarget.style.borderColor = "#D4D4D8"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.03)"; e.currentTarget.style.borderColor = "#E4E4E7"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#71717A", letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</span>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: `${s.color}0A`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={16} color={s.color} strokeWidth={2} />
              </div>
            </div>
            {s.isLive ? (
              <>
                <div style={{ fontSize: 22, fontWeight: 700, color: s.color, letterSpacing: "-0.02em" }}>Online</div>
                <div style={{ fontSize: 11, color: "#71717A", marginTop: 2 }}>{s.sub}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, boxShadow: `0 0 6px ${s.color}60` }} />
                  <span style={{ fontSize: 10, color: s.color, fontWeight: 700, letterSpacing: "0.08em" }}>LIVE</span>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", fontFamily: "var(--font-geist-mono), monospace" }}>{s.value}</span>
                  <span style={{ fontSize: 14, color: "#A1A1AA", fontFamily: "var(--font-geist-mono), monospace" }}>/ {s.max}</span>
                </div>
                <div style={{ fontSize: 11, color: "#71717A", marginTop: 2 }}>{s.sub}</div>
                <div style={{ marginTop: 12, height: 5, background: "#F4F4F5", borderRadius: 3, overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.4 + i * 0.1, duration: 0.7, ease: "easeOut" }}
                    style={{ height: "100%", background: s.color, borderRadius: 3 }} />
                </div>
              </>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
