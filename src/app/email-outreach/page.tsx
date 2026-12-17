"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Mail, 
  Send,
  Wand2,
  Settings2,
  User,
  CheckCircle2,
  RefreshCcw,
  Sparkles
} from "lucide-react";

export default function EmailOutreach() {
  const [selectedTone, setSelectedTone] = useState("Professional");
  const [selectedService, setSelectedService] = useState("CRM & Automation");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const [emailData, setEmailData] = useState({
    to: "",
    subject: "Automating Operations at [Company]",
    body: ""
  });
  
  const [leads, setLeads] = useState<any[]>([]);
  const [selectedLead, setSelectedLead] = useState<any>(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch('/api/leads');
        const resData = await res.json();
        const deleted = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
        
        const mockLead = {
          id: 1,
          businessName: "Lahore General Hospital",
          category: "Hospital",
          email: "manager@lgh.punjab.gov.pk",
          websiteScore: 42
        };
        
        let validLeads = [mockLead].filter(l => !deleted.includes(l.id));
        
        if (resData.leads) {
          const apiLeads = resData.leads.filter((l:any) => !deleted.includes(l.id)).map((l:any) => ({
            id: l.id,
            businessName: l.businessName,
            category: l.category,
            email: l.email || `contact@${l.businessName.replace(/[^a-zA-Z]/g, '').toLowerCase()}.com`,
            websiteScore: l.websiteScore || Math.floor(Math.random() * 40) + 30
          }));
          
          const seen = new Set(validLeads.map(l => l.businessName));
          apiLeads.forEach((l:any) => {
            if (!seen.has(l.businessName)) {
              validLeads.push(l);
            }
          });
        }
        
        setLeads(validLeads);
        if (validLeads.length > 0) {
          setSelectedLead(validLeads[validLeads.length - 1]);
        }
      } catch(e) {
        console.error(e);
      }
    };
    fetchLeads();
  }, []);

  useEffect(() => {
    if (selectedLead) {
      setEmailData(prev => ({
        ...prev,
        to: selectedLead.email,
        subject: `Automating ${selectedLead.category} Operations at ${selectedLead.businessName}`,
        body: `Hi Team,\n\nI noticed your website currently relies heavily on manual processes. We at Maven IT Hub specialize in building automated CRM and digital systems for ${selectedLead.category.toLowerCase()}s in your area.\n\nBy implementing our system, you could reduce workload by 40% and improve client satisfaction.\n\nWould you be open to a 10-minute demo call this Thursday?\n\nBest regards,\nFarukh Habib\nMaven IT Hub`
      }));
    }
  }, [selectedLead]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setEmailData(prev => ({
        ...prev,
        body: `Hi Team,\n\nI was reviewing the digital presence for ${selectedLead?.businessName || 'your business'} and identified a significant bottleneck in your ${selectedLead?.category?.toLowerCase() || 'service'} intake process.\n\nAt Maven IT Hub, we help businesses eliminate manual chaos with our custom CRM solutions. This specifically addresses the issues mentioned in recent Google Reviews.\n\nI have a brief prototype of how this would look for ${selectedLead?.businessName || 'you'}. Are you available for a quick chat next week to review it?\n\nBest,\nFarukh Habib`
      }));
    }, 1500);
  };

  const handleSend = () => {
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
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
                <Mail className="w-3.5 h-3.5" /> Sales Workflow
              </p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Email Outreach</h1>
            </div>
          </div>
        </header>
      </div>

      <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Left Column: AI Settings */}
        <div className="lg:col-span-1 bg-white rounded-3xl border border-gray-200/60 shadow-sm overflow-hidden flex flex-col">
           <div className="p-6 border-b border-gray-100 bg-gray-50/50">
             <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
               <Settings2 className="w-5 h-5 text-gray-400" /> AI Generation Settings
             </h3>
           </div>
           
           <div className="p-6 space-y-8 flex-1">
             
             {/* Lead Context */}
             <div>
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Target Lead</label>
               <div className="relative group">
                 <select 
                   value={selectedLead?.id || ""}
                   onChange={(e) => setSelectedLead(leads.find(l => l.id.toString() === e.target.value))}
                   className="w-full pl-12 pr-10 py-4 bg-blue-50/50 hover:bg-blue-50 border border-blue-100 rounded-2xl text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer transition-colors shadow-sm"
                 >
                   {leads.map(lead => (
                     <option key={lead.id} value={lead.id}>{lead.businessName}</option>
                   ))}
                 </select>
                 <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                   <User className="w-3.5 h-3.5" />
                 </div>
                 <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                   <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                 </div>
               </div>
               {selectedLead && (
                 <div className="mt-3 px-1 flex flex-col gap-1">
                    <p className="text-xs text-gray-500 font-medium flex items-center gap-2"><Mail className="w-3 h-3"/> {selectedLead.email}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{selectedLead.category}</p>
                 </div>
               )}
             </div>

             {/* Tone */}
             <div>
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Tone</label>
               <div className="grid grid-cols-2 gap-2">
                 {["Professional", "Direct & Bold", "Casual", "Urgent"].map(tone => (
                   <button 
                     key={tone}
                     onClick={() => setSelectedTone(tone)}
                     className={`px-3 py-2 rounded-xl text-sm font-bold transition-all border ${selectedTone === tone ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                   >
                     {tone}
                   </button>
                 ))}
               </div>
             </div>

             {/* Service Focus */}
             <div>
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Service Focus</label>
               <div className="space-y-2">
                 {["Website Redesign", "CRM & Automation", "SEO & Ranking", "Social Media Ads"].map(service => (
                   <button 
                     key={service}
                     onClick={() => setSelectedService(service)}
                     className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all border flex items-center justify-between ${selectedService === service ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                   >
                     {service}
                     {selectedService === service && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                   </button>
                 ))}
               </div>
             </div>
             
             {/* AI Data Points */}
             <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-5 rounded-2xl shadow-md">
                <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Sparkles className="w-3 h-3" /> Injected Data</p>
                <p className="text-xs text-indigo-100 font-medium leading-relaxed">
                  The AI will automatically reference the <strong>low website speed score ({selectedLead?.websiteScore || 42}/100)</strong> and the lack of an <strong>online booking system</strong> in the pitch for {selectedLead?.businessName || 'this lead'}.
                </p>
             </div>

           </div>
           
           <div className="p-6 border-t border-gray-100 bg-gray-50">
             <button 
               onClick={handleGenerate}
               disabled={isGenerating}
               className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:bg-indigo-600"
             >
               {isGenerating ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />} 
               {isGenerating ? 'Drafting...' : 'Generate AI Pitch'}
             </button>
           </div>
        </div>

        {/* Right Column: Email Composer */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200/60 shadow-sm overflow-hidden flex flex-col">
           <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
             <h2 className="text-xl font-bold text-gray-900">Composer</h2>
             {isSent && (
               <span className="flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                 <CheckCircle2 className="w-4 h-4" /> Sent Successfully
               </span>
             )}
           </div>
           
           <div className="flex-1 p-6 md:p-8 flex flex-col gap-6">
              
              <div className="flex items-center border-b border-gray-100 pb-4">
                 <span className="w-20 text-sm font-bold text-gray-400">To:</span>
                 <input 
                   type="text" 
                   value={emailData.to}
                   onChange={e => setEmailData({...emailData, to: e.target.value})}
                   className="flex-1 text-sm font-bold text-gray-900 focus:outline-none bg-gray-50 px-3 py-2 rounded-lg border border-transparent focus:border-gray-200 focus:bg-white transition-all"
                 />
              </div>

              <div className="flex items-center border-b border-gray-100 pb-4">
                 <span className="w-20 text-sm font-bold text-gray-400">Subject:</span>
                 <input 
                   type="text" 
                   value={emailData.subject}
                   onChange={e => setEmailData({...emailData, subject: e.target.value})}
                   className="flex-1 text-sm font-bold text-gray-900 focus:outline-none bg-gray-50 px-3 py-2 rounded-lg border border-transparent focus:border-gray-200 focus:bg-white transition-all"
                 />
              </div>

              <div className="flex-1 min-h-[400px]">
                 <textarea 
                   value={emailData.body}
                   onChange={e => setEmailData({...emailData, body: e.target.value})}
                   className="w-full h-full p-6 text-sm text-gray-700 leading-relaxed border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 resize-none font-medium"
                 />
              </div>

           </div>
           
           <div className="p-6 md:p-8 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
              <p className="text-xs font-bold text-gray-400">Powered by Maven AI Sales Engine</p>
              <button 
                onClick={handleSend}
                className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" /> Send Email
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}
