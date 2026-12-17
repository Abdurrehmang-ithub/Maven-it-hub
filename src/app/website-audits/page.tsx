"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Search, 
  Globe, 
  Activity, 
  CheckCircle2,
  FileText,
  Download,
  AlertTriangle,
  Zap,
  LayoutDashboard
} from "lucide-react";

const MOCK_AUDITS = [
  {
    id: 1,
    businessName: "Lahore General Hospital",
    url: "lgh.punjab.gov.pk",
    score: 85,
    date: "Oct 25, 2023",
    status: "Completed",
    summary: "High volume of patients but poor digital presence. High probability of closing a CRM + Appointment Booking system.",
    strengths: ["Established brand", "High daily traffic", "Government backed"],
    weaknesses: ["No online booking", "Outdated website", "Poor Google Reviews management", "Not mobile responsive"],
    competitorAnalysis: "Other private hospitals in Lahore (like Doctors Hospital) have seamless online booking portals and strong SEO presence.",
    proposedSolution: "1. Mobile-first website redesign\n2. Patient Portal & Online Appointment Booking\n3. Automated SMS Reminders\n4. Reputation Management for Google Reviews",
    pricingEstimate: "$1,200/mo + $3,000 Setup"
  },
  {
    id: 2,
    businessName: "Elite Fitness Gym",
    url: "elitefitness.com.pk",
    score: 42,
    date: "Oct 24, 2023",
    status: "Completed",
    summary: "No lead capture system. Relying solely on walk-ins and word of mouth.",
    strengths: ["Good location", "Modern equipment"],
    weaknesses: ["No website", "Social media is inactive", "No online membership signup"],
    competitorAnalysis: "Local competitors run targeted Facebook ads leading to landing pages with free trial signups.",
    proposedSolution: "1. High-converting Landing Page\n2. Facebook Ads Lead Gen Campaign\n3. CRM for follow-ups",
    pricingEstimate: "$800/mo"
  }
];

export default function WebsiteAudits() {
  const [audits, setAudits] = useState<any[]>(MOCK_AUDITS);
  const [selectedAudit, setSelectedAudit] = useState(MOCK_AUDITS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [urlInput, setUrlInput] = useState("");

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch('/api/leads');
        const resData = await res.json();
        if (resData.leads) {
          const deleted = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
          
          setAudits(prev => {
            const validDemoLeads = MOCK_AUDITS.filter(l => !deleted.includes(l.id));
            const demoLeadNames = new Set(validDemoLeads.map(l => l.businessName));
            
            const formattedNewLeads = resData.leads
              .filter((l: any) => !demoLeadNames.has(l.businessName) && !deleted.includes(l.id))
              .map((l: any) => ({
                id: l.id,
                businessName: l.businessName,
                url: l.website || `${l.businessName.replace(/[^a-zA-Z]/g, '').toLowerCase()}.com`,
                score: l.websiteScore || Math.floor(Math.random() * 40) + 40,
                date: new Date(l.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                status: "Completed",
                summary: l.aiOpportunity || "Missing automated systems and weak digital footprint.",
                strengths: ["Established business", "Local presence", "Potential for growth"],
                weaknesses: l.scoreExplanation || ["No online booking", "Outdated website", "Poor Google Reviews management", "Not mobile responsive"],
                competitorAnalysis: `Other local ${l.category?.toLowerCase() || 'businesses'} have seamless online booking portals and strong SEO presence.`,
                proposedSolution: "1. Mobile-first website redesign\n2. CRM & Automation\n3. SEO & Ranking improvement\n4. Reputation Management",
                pricingEstimate: "$1,500/mo + $2,500 Setup"
              }));

            const combinedAudits = [...validDemoLeads, ...formattedNewLeads];
            if (combinedAudits.length > 0 && selectedAudit.id === MOCK_AUDITS[0].id) {
              setSelectedAudit(combinedAudits[0]);
            }
            return combinedAudits;
          });
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchLeads();
  }, []);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setUrlInput("");
      alert("Audit generated successfully (Mock)");
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-gray-50 pb-20 overflow-y-auto font-sans">
      
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-4 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-blue-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <Link href="/" className="p-2.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all text-white shrink-0 shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <p className="text-[10px] font-extrabold text-blue-400 tracking-widest mb-1 uppercase flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> Discovery Tools
              </p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Website Audits</h1>
            </div>
          </div>
          
          <div className="relative z-10 w-full md:w-auto">
             <form onSubmit={handleGenerate} className="flex relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Enter business URL to audit..."
                  className="pl-9 pr-24 py-2 border border-slate-700 rounded-xl text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-80 bg-slate-800/50 hover:bg-slate-800 transition-all shadow-inner"
                />
                <button 
                  type="submit"
                  disabled={isGenerating}
                  className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                >
                  {isGenerating ? 'Scanning...' : 'Audit'}
                </button>
             </form>
          </div>
        </header>
      </div>

      <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Left Column: Audit List */}
        <div className="lg:col-span-1 bg-white rounded-3xl border border-gray-200/60 shadow-sm overflow-hidden flex flex-col h-[800px]">
           <div className="p-6 border-b border-gray-100 bg-gray-50/50">
             <h3 className="text-lg font-bold text-gray-900">Recent Audits</h3>
           </div>
           
           <div className="flex-1 overflow-y-auto p-4 space-y-3">
             {audits.map(audit => (
               <button 
                 key={audit.id}
                 onClick={() => setSelectedAudit(audit)}
                 className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedAudit?.id === audit.id ? 'border-blue-500 bg-blue-50 shadow-md ring-1 ring-blue-500' : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50 shadow-sm'}`}
               >
                 <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-gray-900 line-clamp-1">{audit.businessName}</h4>
                   <span className="text-xs font-bold text-gray-400">{audit.date}</span>
                 </div>
                 <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                   <Globe className="w-3.5 h-3.5 text-gray-400" /> {audit.url}
                 </div>
                 
                 <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1.5 px-2 py-1 bg-white rounded-lg border border-gray-200 shadow-sm">
                     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Score</span>
                     <span className={`text-sm font-black ${audit.score > 70 ? 'text-emerald-600' : audit.score > 40 ? 'text-orange-600' : 'text-red-600'}`}>{audit.score}</span>
                   </div>
                 </div>
               </button>
             ))}
           </div>
        </div>

        {/* Right Column: Audit Details */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200/60 shadow-sm overflow-hidden flex flex-col h-[800px]">
           {selectedAudit ? (
             <>
               <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                 <div>
                   <p className="text-xs font-bold text-blue-600 tracking-wider mb-2 uppercase flex items-center gap-1.5">
                     <Zap className="w-3.5 h-3.5" /> AI Generated Report
                   </p>
                   <h2 className="text-2xl font-black text-gray-900 mb-2">{selectedAudit.businessName}</h2>
                   <a href={`https://${selectedAudit.url}`} target="_blank" rel="noreferrer" className="text-sm font-medium text-gray-500 hover:text-blue-600 flex items-center gap-1.5 transition-colors">
                     <Globe className="w-4 h-4" /> {selectedAudit.url}
                   </a>
                 </div>
                 <button 
                   onClick={() => window.print()}
                   className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-xl text-sm transition-all shadow-md"
                 >
                   <Download className="w-4 h-4" /> Export PDF
                 </button>
               </div>
               
               <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
                  {/* Score Section */}
                  <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-3xl border border-indigo-100 flex items-center justify-between shadow-sm">
                     <div>
                       <h3 className="text-xl font-bold text-gray-900 mb-2">Digital Opportunity Score</h3>
                       <p className="text-sm text-gray-600 max-w-md font-medium leading-relaxed">{selectedAudit.summary}</p>
                     </div>
                     <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-4xl font-black text-indigo-600 shadow-md border-4 border-indigo-50">
                       {selectedAudit.score}
                     </div>
                  </div>

                  {/* Analysis Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50/50 rounded-3xl p-6 border border-emerald-100 shadow-sm">
                      <h4 className="font-bold text-emerald-800 mb-4 flex items-center gap-2 text-lg">
                         <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Strengths
                      </h4>
                      <ul className="space-y-3">
                         {selectedAudit.strengths.map((s, i) => (
                           <li key={i} className="flex gap-2 text-sm text-emerald-700 font-medium">
                             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div> {s}
                           </li>
                         ))}
                      </ul>
                    </div>
                    <div className="bg-red-50/50 rounded-3xl p-6 border border-red-100 shadow-sm">
                      <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2 text-lg">
                         <AlertTriangle className="w-5 h-5 text-red-500" /> Weaknesses
                      </h4>
                      <ul className="space-y-3">
                         {selectedAudit.weaknesses.map((s, i) => (
                           <li key={i} className="flex gap-2 text-sm text-red-700 font-medium">
                             <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div> {s}
                           </li>
                         ))}
                      </ul>
                    </div>
                  </div>

                  {/* Competitor Analysis */}
                  <div>
                     <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                       <Activity className="w-5 h-5 text-gray-400" /> Competitor Analysis
                     </h3>
                     <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-gray-700 text-sm font-medium leading-relaxed">
                       {selectedAudit.competitorAnalysis}
                     </div>
                  </div>

                  {/* Proposed Solution */}
                  <div>
                     <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                       <LayoutDashboard className="w-5 h-5 text-gray-400" /> Maven Proposal
                     </h3>
                     <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
                        
                        <div className="relative z-10 whitespace-pre-line text-sm text-slate-100 mb-8 leading-relaxed font-medium">
                           {selectedAudit.proposedSolution}
                        </div>
                        <div className="relative z-10 pt-6 border-t border-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                           <div>
                             <span className="block text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-bold">Estimated Deal Value</span>
                             <span className="text-xl font-black text-emerald-400">{selectedAudit.pricingEstimate}</span>
                           </div>
                           <Link 
                             href={`/email-outreach?leadId=${selectedAudit.id}`}
                             className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/30 transition-all text-center"
                           >
                             Draft Pitch Email
                           </Link>
                        </div>
                     </div>
                  </div>
               </div>
             </>
           ) : (
             <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-500">
               <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mb-4">
                 <FileText className="w-8 h-8" />
               </div>
               <p className="font-bold text-lg mb-1">No Audit Selected</p>
               <p className="text-sm">Select an audit from the list or generate a new one.</p>
             </div>
           )}
        </div>

      </div>
    </div>
  );
}
