"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Target, 
  Zap, 
  CheckCircle2, 
  PhoneCall, 
  CalendarClock, 
  Trophy,
  AlertCircle
} from "lucide-react";

export default function CommandCentre() {
  const [liveCounts, setLiveCounts] = useState({
    total: 0,
    new: 0,
    contacted: 0,
    meeting: 0,
    closed: 0,
    highOpp: 0
  });

  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch('/api/leads');
        const resData = await res.json();
        if (resData.leads) {
          const deleted = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
          
          let total = 0;
          let newLeads = 0;
          let contacted = 0;
          let meeting = 0;
          let closed = 0;
          let highOpp = 0;

          resData.leads.forEach((l: any) => {
            if (!deleted.includes(l.id)) {
              total++;
              
              const stage = (l.stage || "").toLowerCase();
              if (stage === "new" || stage === "discovered") newLeads++;
              else if (stage === "contacted") contacted++;
              else if (stage === "meeting" || stage === "proposal" || stage === "interested") meeting++;
              else if (stage === "closed" || stage === "won") closed++;
              
              if (l.opportunityScore >= 80 || l.score > 80) highOpp++;
            }
          });

          setLiveCounts({
            total,
            new: newLeads,
            contacted,
            meeting,
            closed,
            highOpp
          });
        }
      } catch (e) {
        console.error(e);
      }
    };
    
    fetchLeads();
    // Refresh every 5 seconds to catch live updates if left open
    const interval = setInterval(fetchLeads, 5000);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-slate-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.1),rgba(255,255,255,0))] text-slate-900 font-sans overflow-x-hidden relative">
      
      {/* Interactive Mouse Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 mix-blend-multiply"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.03), transparent 80%)`
        }}
      />

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-yellow-400/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-blue-300/20 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay"></div>
      </div>

      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-5 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          {/* Animated Glow inside */}
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-blue-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <Link href="/" className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all text-white shrink-0 shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <p className="text-[10px] font-black text-emerald-400 tracking-widest mb-1 uppercase flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Live Environment
              </p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Command Centre</h1>
            </div>
          </div>
          <div className="flex items-center gap-4 self-end md:self-auto relative z-10">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-extrabold shadow-lg shadow-blue-500/30 shrink-0 border border-white/20 cursor-pointer hover:scale-105 transition-transform">
               FH
            </div>
          </div>
        </header>
      </div>

      <div className="p-4 md:p-8 max-w-[1600px] mx-auto w-full relative z-10">
        
        {/* Greeting */}
        <div className="mb-10 md:mb-12 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 mb-3 tracking-tight">Good Evening, Farukh 👋</h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium">Your live sales intelligence matrix is active.</p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-12">
          
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between group hover:-translate-y-1 hover:border-blue-300 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Leads</p>
              <p className="text-3xl font-black text-slate-900">{liveCounts.total}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between group hover:-translate-y-1 hover:border-blue-300 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Qualified (New)</p>
              <p className="text-3xl font-black text-slate-900">{liveCounts.new}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-3xl border border-blue-400 shadow-[0_10px_40px_-10px_rgba(37,99,235,0.4)] flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
            <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-yellow-400/20 blur-2xl rounded-full"></div>
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur text-yellow-300 flex items-center justify-center mb-6 relative z-10 border border-white/30 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest mb-2 drop-shadow-md">High Opp</p>
              <p className="text-3xl font-black text-white drop-shadow-lg">{liveCounts.highOpp}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between group hover:-translate-y-1 hover:border-blue-300 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Contacted</p>
              <p className="text-3xl font-black text-slate-900">{liveCounts.contacted}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between group hover:-translate-y-1 hover:border-blue-300 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform">
              <CalendarClock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Meetings</p>
              <p className="text-3xl font-black text-slate-900">{liveCounts.meeting}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-200/60 shadow-sm flex flex-col justify-between group hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 border border-emerald-100 group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Converted</p>
              <p className="text-3xl font-black text-slate-900">{liveCounts.closed}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Funnel Section */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-200/60 shadow-sm">
             <h3 className="text-2xl font-black text-slate-900 mb-8">Sales Pipeline Funnel</h3>
             
             <div className="flex flex-col gap-4">
               
               {/* Discovered */}
               <div className="flex items-center group">
                 <div className="w-28 shrink-0 text-sm font-bold text-slate-500 uppercase tracking-wider">Total</div>
                 <div className="flex-1 flex items-center gap-4">
                   <div className="h-12 bg-slate-100 rounded-r-2xl relative overflow-hidden flex-1 transition-all">
                     <div className="absolute inset-y-0 left-0 bg-slate-300 w-full group-hover:bg-slate-400 transition-colors"></div>
                   </div>
                   <div className="w-16 font-black text-slate-900 text-xl">{liveCounts.total}</div>
                 </div>
               </div>

               {/* Qualified */}
               <div className="flex items-center group">
                 <div className="w-28 shrink-0 text-sm font-bold text-slate-500 uppercase tracking-wider">Qualified</div>
                 <div className="flex-1 flex items-center gap-4">
                   <div className="h-12 bg-slate-100 rounded-r-2xl relative overflow-hidden flex-1 transition-all">
                     <div className="absolute inset-y-0 left-0 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-1000 ease-out" style={{ width: liveCounts.total > 0 ? `${(liveCounts.new / liveCounts.total) * 100}%` : '0%' }}></div>
                   </div>
                   <div className="w-16 font-black text-slate-900 text-xl">{liveCounts.new}</div>
                 </div>
               </div>

               {/* Contacted */}
               <div className="flex items-center group">
                 <div className="w-28 shrink-0 text-sm font-bold text-slate-500 uppercase tracking-wider">Contacted</div>
                 <div className="flex-1 flex items-center gap-4">
                   <div className="h-12 bg-slate-100 rounded-r-2xl relative overflow-hidden flex-1 transition-all">
                     <div className="absolute inset-y-0 left-0 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.3)] transition-all duration-1000 ease-out" style={{ width: liveCounts.total > 0 ? `${(liveCounts.contacted / liveCounts.total) * 100}%` : '0%' }}></div>
                   </div>
                   <div className="w-16 font-black text-slate-900 text-xl">{liveCounts.contacted}</div>
                 </div>
               </div>

               {/* Meetings */}
               <div className="flex items-center group">
                 <div className="w-28 shrink-0 text-sm font-bold text-slate-500 uppercase tracking-wider">Meetings</div>
                 <div className="flex-1 flex items-center gap-4">
                   <div className="h-12 bg-slate-100 rounded-r-2xl relative overflow-hidden flex-1 transition-all">
                     <div className="absolute inset-y-0 left-0 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.3)] transition-all duration-1000 ease-out" style={{ width: liveCounts.total > 0 ? `${(liveCounts.meeting / liveCounts.total) * 100}%` : '0%' }}></div>
                   </div>
                   <div className="w-16 font-black text-slate-900 text-xl">{liveCounts.meeting}</div>
                 </div>
               </div>

               {/* Won */}
               <div className="flex items-center group">
                 <div className="w-28 shrink-0 text-sm font-bold text-emerald-600 uppercase tracking-wider">Won</div>
                 <div className="flex-1 flex items-center gap-4">
                   <div className="h-12 bg-slate-100 rounded-r-2xl relative overflow-hidden flex-1 transition-all">
                     <div className="absolute inset-y-0 left-0 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-1000 ease-out" style={{ width: liveCounts.total > 0 ? `${(liveCounts.closed / liveCounts.total) * 100}%` : '0%' }}></div>
                   </div>
                   <div className="w-16 font-black text-emerald-600 text-xl">{liveCounts.closed}</div>
                 </div>
               </div>
             </div>
          </div>

          {/* Priorities Section */}
          <div className="bg-white rounded-[2.5rem] p-6 md:p-8 border border-slate-200/60 shadow-sm flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 blur-[50px] rounded-full pointer-events-none"></div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 relative z-10">
              <AlertCircle className="w-5 h-5 text-blue-500" /> Today's Priorities
            </h3>

            <div className="flex-1 flex flex-col gap-4 relative z-10">
              
              {/* Action item: Red (Overdue/Status) */}
              <Link href="/follow-ups" className="group bg-slate-50 hover:bg-slate-100 p-5 rounded-2xl border border-slate-100 transition-all block">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-2 shrink-0 animate-pulse"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 group-hover:text-red-600 transition-colors">8 follow-ups overdue</h4>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">These leads were promised a callback yesterday. High risk of losing momentum.</p>
                  </div>
                </div>
              </Link>

              {/* Action item: Yellow (New/Highlights) */}
              <Link href="/lead-pipeline" className="group bg-slate-50 hover:bg-slate-100 p-5 rounded-2xl border border-slate-100 transition-all block">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 group-hover:text-yellow-600 transition-colors">{liveCounts.new || 14} leads need first contact</h4>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">Newly qualified leads from your discovery scans are waiting for an email.</p>
                  </div>
                </div>
              </Link>

              {/* Action item: Green (Ready/Success) */}
              <Link href="/call-briefs" className="group bg-slate-50 hover:bg-slate-100 p-5 rounded-2xl border border-slate-100 transition-all block">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">{liveCounts.highOpp || 6} high-score leads ready</h4>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">AI has prepared Call Briefs and identified massive web development opportunities.</p>
                  </div>
                </div>
              </Link>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
