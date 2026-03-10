"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Svc { name: string; color: string; data: number[]; }
function gen(): number[] { const p: number[] = []; let v = Math.random()*40+20; for (let i=0;i<30;i++){v=Math.max(5,Math.min(100,v+(Math.random()-0.45)*15));p.push(Math.round(v));} return p; }

const INIT: Svc[] = [
  { name: "Anthropic", color: "#D97706", data: [] },
  { name: "OpenAI", color: "#10B981", data: [] },
  { name: "Groq", color: "#F97316", data: [] },
  { name: "ScrapingBee", color: "#3B82F6", data: [] },
];

function Spark({ data, color, w=180, h=38 }: { data: number[]; color: string; w?: number; h?: number }) {
  if (!data.length) return null;
  const mx=Math.max(...data), mn=Math.min(...data), rng=mx-mn||1;
  const pts=data.map((v,i)=>({x:(i/(data.length-1))*w,y:h-((v-mn)/rng)*(h-4)-2}));
  const d=pts.map((p,i)=>`${i===0?"M":"L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area=d+` L${w},${h} L0,${h} Z`;
  const gid=`sg-${color.replace("#","")}`;
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={0.12}/><stop offset="100%" stopColor={color} stopOpacity={0}/></linearGradient></defs>
      <path d={area} fill={`url(#${gid})`}/>
      <motion.path d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:1}}/>
      <circle cx={pts[pts.length-1].x} cy={pts[pts.length-1].y} r={2.5} fill={color}/>
    </svg>
  );
}

export function TokenSparklines() {
  const [svcs, setSvcs] = useState<Svc[]>(INIT);
  useEffect(() => {
    try { const s=localStorage.getItem("fd4-sparks"); if(s){const p=JSON.parse(s);setSvcs(v=>v.map((x,i)=>({...x,data:p[i]||gen()})));return;} } catch { /* ignore */ }
    const g=INIT.map(s=>({...s,data:gen()}));setSvcs(g);localStorage.setItem("fd4-sparks",JSON.stringify(g.map(x=>x.data)));
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {svcs.map((s, i) => {
        const total=s.data.reduce((a,b)=>a+b,0);
        const last=s.data[s.data.length-1]||0,prev=s.data[s.data.length-2]||last,d=last-prev;
        return (
          <motion.div key={s.name} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}
            style={{border:"1px solid #E4E4E7",borderRadius:12,padding:"20px 20px 14px",background:"#FFFFFF",boxShadow:"0 1px 2px rgba(0,0,0,0.03)",transition:"box-shadow 0.2s"}}
            onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.06)";}}
            onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 1px 2px rgba(0,0,0,0.03)";}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <span style={{fontSize:12,fontWeight:600,color:"#71717A"}}>{s.name}</span>
              <span style={{fontSize:10,fontWeight:700,color:d>=0?"#10B981":"#EF4444",background:d>=0?"rgba(16,185,129,0.07)":"rgba(239,68,68,0.07)",borderRadius:3,padding:"1px 6px",letterSpacing:"0.02em"}}>{d>=0?"+":""}{d}%</span>
            </div>
            <div style={{fontSize:26,fontWeight:800,letterSpacing:"-0.04em",fontFamily:"var(--font-geist-mono), monospace"}}>{(total/1000).toFixed(1)}k</div>
            <div style={{fontSize:11,color:"#A1A1AA",marginBottom:12}}>tokens - 30 days</div>
            <Spark data={s.data} color={s.color}/>
          </motion.div>
        );
      })}
    </div>
  );
}
