"use client";

import { useState, useEffect } from "react";
import { Search, Phone, ArrowLeft, CheckCircle2, AlertCircle, ShieldAlert, Zap, PhoneCall, Mic, MicOff, PhoneOff } from "lucide-react";

// Shared Mock Data
const MOCK_LEADS = [
  { id: 1, businessName: "Lahore General Hospital", category: "Hospital", phone: "042-99264036", contactName: "Dr. Ahmed", score: 85, status: "Audited", area: "Ferozepur Road" },
  { id: 2, businessName: "Smile Dental Clinic", category: "Dental Clinic", phone: "0300-1234567", contactName: "Dr. Sara", score: 92, status: "Contacted", area: "DHA Phase 5" },
  { id: 3, businessName: "Elite Fitness Gym", category: "Gym", phone: "0321-9876543", contactName: "Usman Ali", score: 88, status: "Discovered", area: "Johar Town" },
];

export default function CallBriefs() {
  const [leads, setLeads] = useState<any[]>(MOCK_LEADS);
  const [selectedLead, setSelectedLead] = useState(MOCK_LEADS[0]);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch('/api/leads');
        const resData = await res.json();
        if (resData.leads) {
          const deleted = JSON.parse(localStorage.getItem('deleted_demo_leads') || '[]');
          
          setLeads(prev => {
            const validDemoLeads = MOCK_LEADS.filter(l => !deleted.includes(l.id));
            const demoLeadNames = new Set(validDemoLeads.map(l => l.businessName));
            
            const formattedNewLeads = resData.leads
              .filter((l: any) => !demoLeadNames.has(l.businessName) && !deleted.includes(l.id))
              .map((l: any) => ({
                id: l.id,
                businessName: l.businessName,
                category: l.category,
                phone: l.phone || "No Phone",
                contactName: "Owner / Manager", 
                score: l.opportunityScore || 80,
                status: l.stage || "New",
                area: l.area || l.city
              }));

            const combinedLeads = [...validDemoLeads, ...formattedNewLeads];
            if (combinedLeads.length > 0 && selectedLead.id === MOCK_LEADS[0].id) {
              setSelectedLead(combinedLeads[0]);
            }
            return combinedLeads;
          });
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchLeads();
  }, []);
  const [isCalling, setIsCalling] = useState(false);
  const [isCallAnswered, setIsCallAnswered] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let ringTimeout: NodeJS.Timeout;
    
    if (isCalling) {
      if (!isCallAnswered) {
        // Simulate ringing for 3 seconds before answering
        ringTimeout = setTimeout(() => {
          setIsCallAnswered(true);
        }, 3000);
      } else {
        // Once answered, start the timer
        interval = setInterval(() => {
          setCallDuration(prev => prev + 1);
        }, 1000);
      }
    } else {
      // Reset everything when call ends
      setCallDuration(0);
      setIsMuted(false);
      setIsCallAnswered(false);
    }
    
    return () => {
      clearInterval(interval);
      clearTimeout(ringTimeout);
    };
  }, [isCalling, isCallAnswered]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-gray-50/50">
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-4 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-red-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          <div className="absolute bottom-[-50px] right-[-50px] w-[200px] h-[200px] bg-orange-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-red-400 tracking-widest mb-1 uppercase flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5" /> Sales Execution</p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Call Briefs</h1>
            </div>
          </div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search by name or number" 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-9 pr-4 py-2 border border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-64 bg-slate-800 text-white placeholder-slate-500" 
               />
            </div>
          </div>
        </header>
      </div>

      {/* Main Content Split */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
         {/* Top/Left Side: Lead List */}
         <div className="w-full md:w-1/3 md:border-r border-b md:border-b-0 border-gray-200 bg-white overflow-y-auto flex flex-col h-[40vh] md:h-full shrink-0">
            <div className="p-4 border-b border-gray-100 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
               Ready to Call ({
                 leads.filter(lead => {
                   if (!searchQuery) return true;
                   const q = searchQuery.toLowerCase();
                   return lead.businessName.toLowerCase().includes(q) || lead.phone.includes(q);
                 }).length
               })
            </div>
            <div className="divide-y divide-gray-100">
               {leads.filter(lead => {
                   if (!searchQuery) return true;
                   const q = searchQuery.toLowerCase();
                   return lead.businessName.toLowerCase().includes(q) || lead.phone.includes(q);
               }).map(lead => (
                 <button 
                   key={lead.id}
                   onClick={() => setSelectedLead(lead)}
                   className={`w-full text-left p-5 transition-colors flex items-start justify-between ${selectedLead.id === lead.id ? 'bg-rose-50/50 border-l-4 border-rose-500' : 'hover:bg-gray-50 border-l-4 border-transparent'}`}
                 >
                    <div>
                       <h3 className="font-bold text-gray-900 mb-1">{lead.businessName}</h3>
                       <p className="text-sm text-gray-500 mb-2">{lead.category} • {lead.area}</p>
                       <div className="flex items-center gap-2 text-xs font-medium text-gray-600 bg-white px-2 py-1 rounded border border-gray-200 w-max">
                          <Phone className="w-3 h-3" /> {lead.phone}
                       </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                       <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded font-medium">{lead.status}</span>
                       <span className={`text-xs font-bold px-2 py-1 rounded border ${lead.score > 80 ? 'bg-green-50 text-green-700 border-green-100' : 'bg-orange-50 text-orange-700 border-orange-100'}`}>
                         Score: {lead.score}
                       </span>
                    </div>
                 </button>
               ))}
            </div>
         </div>

         {/* Bottom/Right Side: AI Sales Script & Brief */}
         <div className="w-full md:w-2/3 bg-gray-50 overflow-y-auto flex-1">
            <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6 md:space-y-8">
               
               {/* Contact Header */}
               <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Target Contact</p>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex flex-wrap items-center gap-2">
                       {selectedLead.contactName} <span className="text-sm font-normal text-gray-500">({selectedLead.businessName})</span>
                    </h2>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button 
                      onClick={() => {
                        const num = selectedLead.phone || "";
                        const cleanNum = num.replace(/\D/g, "");
                        const waNum = cleanNum.startsWith("0") ? "92" + cleanNum.substring(1) : cleanNum;

                        if (window.innerWidth >= 768) {
                          // Laptop: Open WhatsApp
                          const msg = encodeURIComponent("Assalam o Alaikum! from Farukh Habib");
                          window.open(`https://web.whatsapp.com/send?phone=${waNum}&text=${msg}`, "_blank");
                        } else {
                          // Mobile: Open native phone dialer
                          window.location.href = `tel:${cleanNum}`;
                        }
                      }}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all shadow-md bg-green-600 hover:bg-green-700"
                    >
                       <PhoneCall className="w-5 h-5" /> Smart Call
                    </button>
                  </div>
               </div>

               {/* AI Intelligence Brief */}
               <div className="grid grid-cols-2 gap-6">
                  {/* Vulnerability */}
                  <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 relative overflow-hidden">
                     <ShieldAlert className="w-24 h-24 text-orange-100 absolute -bottom-4 -right-4 opacity-50" />
                     <h3 className="font-bold text-orange-900 mb-2 relative z-10">Digital Vulnerability</h3>
                     <p className="text-sm text-orange-800 relative z-10 leading-relaxed">
                       They do not have a dedicated landing page, meaning they are likely paying for ads but bleeding local search traffic directly to their competitors.
                     </p>
                  </div>
                  {/* Pitch Angle */}
                  <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 relative overflow-hidden">
                     <Zap className="w-24 h-24 text-emerald-100 absolute -bottom-4 -right-4 opacity-50" />
                     <h3 className="font-bold text-emerald-900 mb-2 relative z-10">Pitch Angle</h3>
                     <p className="text-sm text-emerald-800 relative z-10 leading-relaxed">
                       Lead with the fact that you audited their local competitors and found a gap where they can acquire {selectedLead.category.toLowerCase()} clients for half the cost.
                     </p>
                  </div>
               </div>

               {/* Flow Buttons */}
               <div className="flex gap-2 pb-2 overflow-x-auto min-w-max">
                  <button className="px-4 py-2 bg-rose-600 text-white rounded-xl text-sm font-bold shadow-md shadow-rose-500/20 whitespace-nowrap">Direct Pitch</button>
                  <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-bold whitespace-nowrap">Discovery Focused</button>
                  <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-bold whitespace-nowrap">Follow-up Call</button>
               </div>

               {/* The Script */}
               <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/80 flex items-center justify-between gap-2">
                     <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                       <h3 className="font-bold text-gray-900">AI Call Script</h3>
                     </div>
                     <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded">Live Assist Active</span>
                  </div>
                  
                  <div className="p-6 space-y-6">
                     {/* Gatekeeper */}
                     <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">1. Suggested Opening</h4>
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm text-gray-700 font-medium">
                           "Hi, I was looking into your {selectedLead.category.toLowerCase()} locally and needed to speak with {selectedLead.contactName} regarding a gap in your local search visibility. Are they available?"
                        </div>
                     </div>

                     {/* The Hook */}
                     <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">2. The Hook</h4>
                        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 text-sm text-indigo-900 font-medium relative">
                           <div className="absolute top-2 right-2 flex gap-1">
                             <button className="px-2 py-1 bg-white text-xs font-bold text-indigo-600 border border-indigo-200 rounded shadow-sm hover:bg-indigo-50">Softer Approach</button>
                             <button className="px-2 py-1 bg-white text-xs font-bold text-indigo-600 border border-indigo-200 rounded shadow-sm hover:bg-indigo-50">More Aggressive</button>
                           </div>
                           <p className="mt-6">"Hi {selectedLead.contactName}, this is Farukh from Maven IT Hub. I'll be brief—I was auditing {selectedLead.category.toLowerCase()}s in {selectedLead.area}, and I noticed you guys don't have a high-converting landing page. You're likely losing inbound leads to competitors right now. We build systems that plug that exact leak."</p>
                        </div>
                     </div>

                     {/* Objection Handling */}
                     <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">3. Objection Handling</h4>
                        <div className="space-y-3">
                           <div className="bg-white p-4 rounded-xl border border-red-100 flex items-start gap-3 relative group">
                              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                 <p className="text-xs font-bold text-red-600 uppercase mb-1">If they say: "We already use an agency"</p>
                                 <p className="text-sm text-gray-700">"That's great. However, if they were doing their job fully, this massive gap in local search wouldn't exist. Let me show you what they missed in a 10-minute audit."</p>
                              </div>
                              <button className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">Log Objection</button>
                           </div>
                           <div className="bg-white p-4 rounded-xl border border-red-100 flex items-start gap-3 relative group">
                              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                 <p className="text-xs font-bold text-red-600 uppercase mb-1">If they say: "Too expensive / No budget"</p>
                                 <p className="text-sm text-gray-700">"We actually operate on a performance baseline. Every day without this system is costing you revenue. I can prove the ROI before you spend a dime."</p>
                              </div>
                              <button className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">Log Objection</button>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </div>

      {/* Live Call Dialer Popup Modal */}
      {isCalling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm bg-gray-900 rounded-3xl shadow-2xl border border-gray-800 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-8 text-center flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-gray-800 border-4 border-gray-700 flex items-center justify-center mb-6 shadow-inner relative">
                 <div className={`absolute inset-0 rounded-full border-2 animate-ping opacity-50 ${isCallAnswered ? 'border-green-500' : 'border-yellow-500'}`}></div>
                 <span className="text-4xl font-bold text-gray-400">
                   {selectedLead.contactName.charAt(0)}
                 </span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{selectedLead.contactName}</h2>
              <p className="text-gray-400 font-medium mb-4">{selectedLead.businessName}</p>
              
              {isCallAnswered ? (
                <div className="text-emerald-400 font-mono text-2xl tracking-widest bg-gray-800/80 px-5 py-2 rounded-full border border-gray-700/50 shadow-inner">
                  {formatTime(callDuration)}
                </div>
              ) : (
                <div className="text-yellow-400 font-medium text-lg tracking-wide bg-gray-800/80 px-5 py-2 rounded-full border border-gray-700/50 shadow-inner animate-pulse">
                  Ringing...
                </div>
              )}
            </div>
            
            <div className="bg-gray-800 p-8 pt-6 flex items-center justify-center gap-8 border-t border-gray-700/50">
               <div className="flex flex-col items-center gap-2">
                 <button 
                   onClick={() => setIsMuted(!isMuted)}
                   disabled={!isCallAnswered}
                   className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors shadow-lg ${!isCallAnswered ? 'bg-gray-800 text-gray-600 opacity-50 cursor-not-allowed' : isMuted ? 'bg-gray-100 text-gray-900' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                 >
                   {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                 </button>
                 <span className="text-xs font-medium text-gray-400">{isMuted ? 'Muted' : 'Mute'}</span>
               </div>

               <div className="flex flex-col items-center gap-2">
                 <button 
                   onClick={() => setIsCalling(false)}
                   className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors shadow-lg hover:shadow-red-500/25 shadow-red-500/20"
                 >
                   <PhoneOff className="w-7 h-7" />
                 </button>
                 <span className="text-xs font-bold text-red-400 uppercase tracking-wider">End Call</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
