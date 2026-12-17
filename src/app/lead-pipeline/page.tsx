"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MoreHorizontal, Plus, Search, ArrowLeft, CheckCircle2, Activity, Send, Edit3, User, Users, Mail, Sparkles, Building2, ChevronRight, Zap, Trash2 } from "lucide-react";

// Mock Data for Pipeline
const initialData = {
  stages: [
    { id: "new", title: "New", dot: "bg-blue-400" },
    { id: "qualified", title: "Qualified", dot: "bg-indigo-400" },
    { id: "contacted", title: "Contacted", dot: "bg-yellow-400" },
    { id: "interested", title: "Interested", dot: "bg-orange-400" },
    { id: "meeting", title: "Meeting", dot: "bg-purple-400" },
    { id: "proposal", title: "Proposal", dot: "bg-pink-400" },
    { id: "won", title: "Won / Lost", dot: "bg-emerald-500" }
  ],
  leads: [
    { id: 1, businessName: "Lahore General Hospital", category: "Hospital", stage: "qualified", score: 85, value: "$1,200", init: "LG" },
    { id: 2, businessName: "Smile Dental Clinic", category: "Dental Clinic", stage: "contacted", score: 92, value: "$850", init: "SD" },
    { id: 3, businessName: "TechHub Solutions", category: "Software House", stage: "interested", score: 78, value: "$2,500", init: "TS" },
    { id: 4, businessName: "Elite Fitness Gym", category: "Gyms & Fitness Centers", stage: "new", score: 88, value: "$500", init: "EF" },
    { id: 5, businessName: "Al-Razi Pharmacy", category: "Pharmacies", stage: "new", score: 71, value: "$300", init: "AP" },
    { id: 6, businessName: "Nova Real Estate", category: "Real Estate", stage: "won", score: 95, value: "$4,000", init: "NR" }
  ]
};

export default function LeadPipeline() {
  const [data, setData] = useState(initialData);
  const [draggedLead, setDraggedLead] = useState<number | null>(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch('/api/leads');
        const resData = await res.json();
        if (resData.leads) {
          const deleted = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
          
          setData(prev => {
            const validDemoLeads = initialData.leads.filter(l => !deleted.includes(l.id));
            const demoLeadNames = new Set(validDemoLeads.map(l => l.businessName));
            const newLeads = resData.leads.filter((l: any) => !demoLeadNames.has(l.businessName) && !deleted.includes(l.id));

            return {
              ...prev,
              leads: [...validDemoLeads, ...newLeads]
            };
          });
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchLeads();
  }, []);


  // Audit State
  const [isGenerating, setIsGenerating] = useState<number | null>(null);
  const [auditLead, setAuditLead] = useState<any | null>(null);
  const [selectedAudit, setSelectedAudit] = useState<any | null>(null);

  // Email State
  const [isDraftingEmail, setIsDraftingEmail] = useState<number | null>(null);
  const [emailLead, setEmailLead] = useState<any | null>(null);
  const [emailDraft, setEmailDraft] = useState<any | null>(null);

  const handleGenerateAudit = async (lead: any) => {
    setIsGenerating(lead.id);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead })
      });
      const resData = await res.json();
      if (resData.success) {
        setAuditLead(lead);
        setSelectedAudit(resData.audit);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleDraftEmail = async (lead: any) => {
    setIsDraftingEmail(lead.id);
    try {
      const res = await fetch("/api/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead })
      });
      const resData = await res.json();
      if (resData.success) {
        setEmailLead(lead);
        setEmailDraft(resData.email);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDraftingEmail(null);
    }
  };

  const [searchQuery, setSearchQuery] = useState("");

  const handleDragStart = (id: number) => {
    setDraggedLead(id);
  };


  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); 
  };

  const handleDrop = (stageId: string) => {
    if (draggedLead !== null) {
      setData(prev => ({
        ...prev,
        leads: prev.leads.map(lead => 
          lead.id === draggedLead ? { ...lead, stage: stageId } : lead
        )
      }));
      setDraggedLead(null);
    }
  };

  const handleRemoveLead = async (id: number) => {
    setData(prev => ({
      ...prev,
      leads: prev.leads.filter(l => l.id !== id)
    }));

    const deleted = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
    if (!deleted.includes(id)) {
      deleted.push(id);
      localStorage.setItem('deleted_demo_leads', JSON.stringify(deleted));
    }

    try {
      await fetch('/api/leads', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
    } catch (err) {
      console.error(err);
    }
  };

  const [stageToDelete, setStageToDelete] = useState<string | null>(null);

  const handleRemoveStage = (stageId: string) => {
    setStageToDelete(stageId);
  };

  const confirmRemoveStage = () => {
    if (stageToDelete) {
      const deletedStages = JSON.parse(localStorage.getItem('deleted_demo_stages') || '[]');
      if (!deletedStages.includes(stageToDelete)) {
        deletedStages.push(stageToDelete);
        localStorage.setItem('deleted_demo_stages', JSON.stringify(deletedStages));
      }

      setData(prev => {
        const stageLeads = prev.leads.filter(l => l.stage === stageToDelete);
        
        const deletedLeads = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
        stageLeads.forEach(l => {
          if (!deletedLeads.includes(l.id)) deletedLeads.push(l.id);
        });
        localStorage.setItem('deleted_demo_leads', JSON.stringify(deletedLeads));

        return {
          stages: prev.stages.filter(s => s.id !== stageToDelete),
          leads: prev.leads.filter(l => l.stage !== stageToDelete)
        };
      });
      setStageToDelete(null);
    }
  };

  useEffect(() => {
    // Check deleted stages on mount
    const deletedStages = JSON.parse(localStorage.getItem('deleted_demo_stages') || '[]');
    if (deletedStages.length > 0) {
      setData(prev => ({
        ...prev,
        stages: prev.stages.filter(s => !deletedStages.includes(s.id))
      }));
    }

    fetch("/api/leads")
      .then(res => res.json())
      .then(resData => {
        if (resData.leads && resData.leads.length > 0) {
          const deletedLeads = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
          
          const formatted = resData.leads
            .filter((l: any) => !deletedLeads.includes(l.id))
            .map((l: any) => ({
             ...l,
             init: l.businessName.substring(0, 2).toUpperCase()
          }));
          
          setData(prev => ({
            ...prev,
            leads: [...formatted, ...initialData.leads.filter((l:any) => !deletedLeads.includes(l.id))]
          }));
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-[#f8fafc] font-sans">
      {/* Topbar */}
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-4 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-blue-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          <div className="absolute bottom-[-50px] right-[-50px] w-[200px] h-[200px] bg-purple-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-blue-400 tracking-widest mb-1 uppercase flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> Sales Workflow</p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Lead Pipeline</h1>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:flex-none group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search pipeline..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-9 pr-4 py-2 border border-slate-700 rounded-xl text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64 bg-slate-800/50 hover:bg-slate-800 transition-all shadow-inner" 
               />
            </div>
            <Link href="/" className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5 shrink-0">
               <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Add Lead</span>
            </Link>
          </div>
        </header>
      </div>

      {/* Clean & Attractive Kanban Board */}
      <div className="flex-1 p-4 md:p-6 lg:p-8 max-w-[100vw] overflow-x-auto">
        <div className="flex gap-4 lg:gap-6 items-start pb-8 min-w-max">
          {data.stages.map((stage) => {
            const stageLeads = data.leads.filter(l => {
              if (l.stage !== stage.id) return false;
              if (!searchQuery) return true;
              const q = searchQuery.toLowerCase();
              return l.businessName?.toLowerCase().includes(q) || 
                     l.category?.toLowerCase().includes(q);
            });
            
            return (
              <div 
                key={stage.id} 
                className="flex flex-col bg-gray-50/80 rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[300px] w-[320px] shrink-0"
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(stage.id)}
              >
                {/* Stage Header */}
                <div className="bg-white px-4 py-4 border-b border-gray-100 flex items-center justify-between relative">
                   <div className={`absolute top-0 left-0 w-full h-1 ${stage.dot}`}></div>
                   <div className="flex items-center gap-2.5">
                      <h3 className="font-bold text-gray-800 text-sm tracking-wide">{stage.title}</h3>
                      <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        {stageLeads.length}
                      </span>
                   </div>
                   <div className="flex items-center gap-1">
                     <button className="text-gray-300 hover:text-gray-600 transition-colors p-1"><MoreHorizontal className="w-4 h-4" /></button>
                     <button 
                       onClick={() => handleRemoveStage(stage.id)} 
                       className="text-gray-300 hover:text-red-500 transition-colors p-1"
                       title="Remove Category"
                     >
                       <Trash2 className="w-4 h-4" />
                     </button>
                   </div>
                </div>

                {/* Cards Container */}
                <div className="flex-1 p-3 space-y-3">
                  {stageLeads.map(lead => (
                    <div 
                      key={lead.id}
                      draggable
                      onDragStart={() => handleDragStart(lead.id)}
                      className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 cursor-grab active:cursor-grabbing transition-all group relative"
                    >
                      <div className="flex justify-between items-start mb-1.5">
                         <h4 className="font-bold text-gray-900 text-sm leading-tight pr-4 group-hover:text-blue-600 transition-colors">{lead.businessName}</h4>
                         <button 
                           onClick={(e) => { e.stopPropagation(); handleRemoveLead(lead.id); }}
                           className="text-gray-300 hover:text-red-500 bg-gray-50 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
                           title="Permanently Delete Lead"
                         >
                           <Trash2 className="w-3.5 h-3.5" />
                         </button>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-3">
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{lead.category}</span>
                         <span className="text-gray-300">•</span>
                         <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${lead.score > 80 ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                           Score: {lead.score}
                         </span>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-50">
                         <button 
                           onClick={(e) => { e.stopPropagation(); handleGenerateAudit(lead); }}
                           disabled={isGenerating === lead.id}
                           className="flex justify-center items-center gap-1.5 py-1.5 bg-blue-50/50 hover:bg-blue-50 text-blue-600 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                         >
                           {isGenerating === lead.id ? 'Wait...' : <><Activity className="w-3.5 h-3.5" /> Audit</>}
                         </button>
                         <button 
                           onClick={(e) => { e.stopPropagation(); handleDraftEmail(lead); }}
                           disabled={isDraftingEmail === lead.id}
                           className="flex justify-center items-center gap-1.5 py-1.5 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                         >
                           {isDraftingEmail === lead.id ? 'Wait...' : <><Sparkles className="w-3.5 h-3.5" /> Email</>}
                         </button>
                      </div>
                    </div>
                  ))}
                  
                  {/* Drop zone indicator */}
                  {stageLeads.length === 0 && (
                    <div className="h-20 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 bg-gray-50/50">
                      <Plus className="w-4 h-4 mb-1 opacity-50" />
                      <p className="text-[10px] font-bold uppercase tracking-widest">Drop Here</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Audit Modal Overlay */}
      {selectedAudit && auditLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
           {/* Click away to close layer */}
           <div className="absolute inset-0" onClick={() => setSelectedAudit(null)}></div>
           
          <div className="w-full max-w-2xl bg-white h-full shadow-[0_0_40px_rgba(0,0,0,0.3)] overflow-y-auto animate-in slide-in-from-right duration-300 relative z-10">
             <div className="px-6 md:px-8 py-5 border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-md z-20 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-bold text-indigo-600 tracking-widest mb-1 uppercase flex items-center gap-1"><Sparkles className="w-3 h-3"/> AI Generated Report</p>
                  <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">{auditLead.businessName}</h2>
                </div>
                <button onClick={() => setSelectedAudit(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ChevronRight className="w-6 h-6 text-gray-500" />
                </button>
             </div>
             
             <div className="p-6 md:p-8 space-y-6 md:space-y-8 pb-24">
                {/* Score Section */}
                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 md:p-8 rounded-3xl shadow-xl shadow-indigo-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
                   <div className="relative z-10">
                     <h3 className="text-xl font-extrabold text-white mb-2">Digital Opportunity Score</h3>
                     <p className="text-sm text-indigo-100 max-w-md leading-relaxed font-medium">{selectedAudit.summary}</p>
                   </div>
                   <div className="w-24 h-24 shrink-0 rounded-full bg-white flex items-center justify-center text-4xl font-black text-indigo-600 shadow-[0_0_20px_rgba(255,255,255,0.3)] relative z-10 border-4 border-indigo-200">
                     {selectedAudit.score}
                   </div>
                </div>

                {/* Analysis Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100 hover:shadow-md transition-shadow">
                    <h4 className="font-extrabold text-emerald-800 mb-4 flex items-center gap-2">
                       <CheckCircle2 className="w-5 h-5" /> Strengths
                    </h4>
                    <ul className="space-y-3 text-sm text-emerald-700 font-medium">
                       {selectedAudit.strengths.map((s: string, i: number) => (
                         <li key={i} className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></div> {s}</li>
                       ))}
                    </ul>
                  </div>
                  <div className="bg-orange-50/50 rounded-2xl p-6 border border-orange-100 hover:shadow-md transition-shadow">
                    <h4 className="font-extrabold text-orange-800 mb-4 flex items-center gap-2">
                       <Activity className="w-5 h-5" /> Weaknesses
                    </h4>
                    <ul className="space-y-3 text-sm text-orange-700 font-medium">
                       {selectedAudit.weaknesses.map((s: string, i: number) => (
                         <li key={i} className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0"></div> {s}</li>
                       ))}
                    </ul>
                  </div>
                </div>

                {/* Competitor Analysis */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                   <h3 className="text-lg font-extrabold text-gray-900 mb-4 flex items-center gap-2">
                     <Users className="w-5 h-5 text-indigo-500" /> Competitor Analysis
                   </h3>
                   <p className="text-sm text-gray-600 leading-relaxed font-medium">
                     {selectedAudit.competitorAnalysis}
                   </p>
                </div>

                {/* Proposed Solution */}
                <div className="bg-gray-900 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full"></div>
                   <h3 className="text-lg font-extrabold text-white mb-6 relative z-10 flex items-center gap-2">
                     <Sparkles className="w-5 h-5 text-purple-400" /> Maven Proposal
                   </h3>
                   <div className="whitespace-pre-line text-sm text-gray-300 mb-8 leading-relaxed font-medium relative z-10">
                      {selectedAudit.proposedSolution}
                   </div>
                   <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                      <div>
                        <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Estimated Value</span>
                        <span className="font-black text-2xl text-white">{selectedAudit.pricingEstimate}</span>
                      </div>
                      <button className="px-6 py-3 bg-white text-gray-900 rounded-xl text-sm font-extrabold shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:bg-gray-100 transition-colors">
                        Export to PDF
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Email Composer Modal Overlay */}
      {emailDraft && emailLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
           {/* Click away to close layer */}
           <div className="absolute inset-0" onClick={() => setEmailDraft(null)}></div>

          <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 relative z-10">
             
             {/* Header */}
             <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shadow-inner">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900">AI Outreach Composer</h2>
                    <p className="text-xs text-gray-500 font-bold mt-0.5 tracking-wide">Drafting to: {emailLead.businessName}</p>
                  </div>
                </div>
                <button onClick={() => setEmailDraft(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                  <ArrowLeft className="w-5 h-5 rotate-180" />
                </button>
             </div>
             
             {/* Body */}
             <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                <div className="space-y-6">
                   <div className="flex items-center border-b border-gray-100 pb-4">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-wider w-24">To:</span>
                      <span className="text-sm font-bold text-gray-700 px-3 py-1.5 bg-gray-100 rounded-lg flex items-center gap-2 border border-gray-200">
                        <User className="w-4 h-4 text-gray-500" /> Owner / Manager ({emailLead.businessName})
                      </span>
                   </div>
                   <div className="flex items-center border-b border-gray-100 pb-4">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-wider w-24">Subject:</span>
                      <input 
                        type="text" 
                        defaultValue={emailDraft.subject}
                        className="flex-1 text-base font-extrabold text-gray-900 focus:outline-none focus:bg-gray-50 p-2 rounded-lg transition-colors border border-transparent focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50"
                      />
                   </div>
                   <div className="pt-2 relative group">
                      <div className="absolute top-4 right-4 bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Sparkles className="w-3 h-3" /> AI Generated
                      </div>
                      <textarea 
                        defaultValue={emailDraft.body}
                        className="w-full h-[300px] md:h-[350px] p-6 text-sm text-gray-700 font-medium leading-relaxed border border-gray-200 rounded-2xl focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 resize-none bg-gray-50/50"
                      />
                   </div>
                </div>
             </div>

             {/* Footer */}
             <div className="px-6 md:px-8 py-5 border-t border-gray-100 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-gray-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 self-start sm:self-auto">
                  <Activity className="w-4 h-4 text-emerald-500" /> 92% Conversion Probability
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-bold transition-colors shadow-sm">
                     <Edit3 className="w-4 h-4" /> Rewrite
                  </button>
                  <button 
                    onClick={() => {
                      alert('Outreach queued for sending!');
                      setEmailDraft(null);
                    }}
                    className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-extrabold shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-0.5 transition-all"
                  >
                     <Send className="w-4 h-4" /> Send Now
                  </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Delete Stage Modal */}
      {stageToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           {/* Click away to close */}
           <div className="absolute inset-0" onClick={() => setStageToDelete(null)}></div>
           
           <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 relative z-10 animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-5 mx-auto">
                <Trash2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 text-center mb-2">Delete Category?</h3>
              <p className="text-sm text-gray-500 text-center mb-8 font-medium">
                Are you sure you want to permanently remove this pipeline stage? <strong className="text-gray-700">All leads inside it will also be permanently deleted.</strong> This action cannot be undone.
              </p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setStageToDelete(null)}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-bold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmRemoveStage}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-extrabold shadow-lg shadow-red-500/30 transition-all hover:-translate-y-0.5"
                >
                  Delete Permanently
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
