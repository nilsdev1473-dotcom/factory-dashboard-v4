"use client";
import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface CostData { today: string; week: string; month: string; budget: string; }
type Field = keyof CostData;
interface Row { name: string; data: CostData; color: string; }

const DEFAULTS: Row[] = [
  { name: "Anthropic", data: { today: "2.40", week: "15.20", month: "38.50", budget: "50.00" }, color: "#D97706" },
  { name: "OpenAI", data: { today: "0.80", week: "4.10", month: "12.30", budget: "20.00" }, color: "#10B981" },
  { name: "Groq", data: { today: "0.05", week: "0.30", month: "1.20", budget: "10.00" }, color: "#F97316" },
  { name: "ScrapingBee", data: { today: "0.20", week: "1.40", month: "8.60", budget: "49.00" }, color: "#3B82F6" },
  { name: "Vercel", data: { today: "0.00", week: "0.00", month: "0.00", budget: "20.00" }, color: "#09090B" },
];
const FIELDS: Field[] = ["today", "week", "month", "budget"];

export function CostTracker() {
  const [rows, setRows] = useState<Row[]>(DEFAULTS);
  useEffect(() => {
    try { const s = localStorage.getItem("fd4-costs"); if (s) { const p: CostData[] = JSON.parse(s); setRows(pr => pr.map((r, i) => p[i] ? { ...r, data: { ...r.data, ...p[i] } } : r)); } } catch { /* ignore */ }
  }, []);
  const persist = useCallback((u: Row[]) => { localStorage.setItem("fd4-costs", JSON.stringify(u.map(r => r.data))); }, []);
  function update(i: number, f: Field, v: string) {
    setRows(pr => { const n = pr.map((r, ri) => ri === i ? { ...r, data: { ...r.data, [f]: v } } : r); persist(n); return n; });
  }
  const totals = FIELDS.reduce((a, f) => { a[f] = rows.reduce((s, r) => s + (parseFloat(r.data[f]) || 0), 0).toFixed(2); return a; }, {} as Record<Field, string>);

  return (
    <div style={{ border: "1px solid #E4E4E7", borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 90px 90px 150px", padding: "10px 20px", background: "#FAFAFA", borderBottom: "1px solid #E4E4E7" }}>
        {["Service", "Today", "This Week", "This Month", "Budget", "Usage"].map(h => <span key={h} style={{ fontSize: 10, fontWeight: 700, color: "#71717A", letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</span>)}
      </div>
      {rows.map((row, i) => {
        const spent = parseFloat(row.data.month) || 0;
        const budget = parseFloat(row.data.budget) || 1;
        const pct = Math.min((spent / budget) * 100, 100);
        const warn = pct > 80;
        return (
          <motion.div key={row.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 90px 90px 150px", padding: "11px 20px", borderBottom: "1px solid #E4E4E7", alignItems: "center",
              transition: "background 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#FAFAFA"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: row.color, flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 500 }}>{row.name}</span>
            </div>
            {FIELDS.map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#A1A1AA", marginRight: 1 }}>$</span>
                <input type="text" value={row.data[f]} onChange={e => update(i, f, e.target.value)}
                  style={{ width: 62, background: "transparent", border: "1px solid transparent", outline: "none", fontSize: 13, fontFamily: "var(--font-geist-mono), monospace", color: "#09090B", padding: "3px 5px", borderRadius: 4, transition: "border-color 0.15s, background 0.15s" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#10B981"; e.currentTarget.style.background = "#FAFAFA"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.background = "transparent"; }} />
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1, height: 6, background: "#F4F4F5", borderRadius: 3, overflow: "hidden" }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.3, duration: 0.6 }}
                  style={{ height: "100%", background: warn ? "#EF4444" : row.color, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, fontFamily: "var(--font-geist-mono), monospace", color: warn ? "#EF4444" : "#71717A", minWidth: 32, textAlign: "right" }}>{pct.toFixed(0)}%</span>
            </div>
          </motion.div>
        );
      })}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 90px 90px 150px", padding: "11px 20px", background: "#FAFAFA", borderTop: "1px solid #E4E4E7" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>TOTAL</span>
        {FIELDS.map(f => <span key={f} style={{ fontSize: 13, fontWeight: 700, fontFamily: "var(--font-geist-mono), monospace" }}>${totals[f]}</span>)}
        <span />
      </div>
    </div>
  );
}
