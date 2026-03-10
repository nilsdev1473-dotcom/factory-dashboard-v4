"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const AreaChart = dynamic(() => import("recharts").then(m => m.AreaChart), { ssr: false });
const Area = dynamic(() => import("recharts").then(m => m.Area), { ssr: false });
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import("recharts").then(m => m.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false });

function generateData() {
  const data = [];
  const acc = { Anthropic: 0, OpenAI: 0, Groq: 0, ScrapingBee: 0 };
  for (let i = 0; i < 30; i++) {
    acc.Anthropic += Math.random() * 2 + 0.5;
    acc.OpenAI += Math.random() * 0.8 + 0.1;
    acc.Groq += Math.random() * 0.15 + 0.01;
    acc.ScrapingBee += Math.random() * 0.5 + 0.05;
    const d = new Date(); d.setDate(d.getDate() - 29 + i);
    data.push({ day: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }), Anthropic: +acc.Anthropic.toFixed(2), OpenAI: +acc.OpenAI.toFixed(2), Groq: +acc.Groq.toFixed(2), ScrapingBee: +acc.ScrapingBee.toFixed(2) });
  }
  return data;
}

export function CostOverTime() {
  const [data, setData] = useState<ReturnType<typeof generateData>>([]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    try { const s=localStorage.getItem("fd4-chart"); if(s){setData(JSON.parse(s));return;} } catch { /* ignore */ }
    const d=generateData(); setData(d); localStorage.setItem("fd4-chart",JSON.stringify(d));
  }, []);

  if (!mounted || !data.length) return <div style={{height:320,background:"#FAFAFA",border:"1px solid #E4E4E7",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",color:"#71717A",fontSize:13}}>Loading chart...</div>;

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{border:"1px solid #E4E4E7",borderRadius:12,padding:"24px 20px 16px",background:"#FFFFFF",boxShadow:"0 1px 2px rgba(0,0,0,0.03)"}}>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{top:5,right:20,bottom:5,left:10}}>
          <defs>
            <linearGradient id="gAnth" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D97706" stopOpacity={0.15}/><stop offset="95%" stopColor="#D97706" stopOpacity={0}/></linearGradient>
            <linearGradient id="gOAI" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.15}/><stop offset="95%" stopColor="#10B981" stopOpacity={0}/></linearGradient>
            <linearGradient id="gGroq" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F97316" stopOpacity={0.15}/><stop offset="95%" stopColor="#F97316" stopOpacity={0}/></linearGradient>
            <linearGradient id="gSB" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15}/><stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/></linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" />
          <XAxis dataKey="day" tick={{fontSize:10,fill:"#71717A"}} tickLine={false} axisLine={{stroke:"#E4E4E7"}} interval={4} />
          <YAxis tick={{fontSize:10,fill:"#71717A"}} tickLine={false} axisLine={{stroke:"#E4E4E7"}} tickFormatter={(v: number) => `$${v}`} />
          <Tooltip contentStyle={{background:"#fff",border:"1px solid #E4E4E7",borderRadius:8,fontSize:12,boxShadow:"0 4px 12px rgba(0,0,0,0.08)"}} />
          <Area type="monotone" dataKey="Anthropic" stroke="#D97706" strokeWidth={2} fill="url(#gAnth)" />
          <Area type="monotone" dataKey="OpenAI" stroke="#10B981" strokeWidth={2} fill="url(#gOAI)" />
          <Area type="monotone" dataKey="Groq" stroke="#F97316" strokeWidth={2} fill="url(#gGroq)" />
          <Area type="monotone" dataKey="ScrapingBee" stroke="#3B82F6" strokeWidth={2} fill="url(#gSB)" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
