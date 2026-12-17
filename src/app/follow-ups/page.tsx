"use client";

import { useState } from "react";
import { Search, CalendarDays, CheckCircle2, AlertCircle, Clock, Send, RotateCw, Sparkles, Mail, MessageSquare, ArrowLeft } from "lucide-react";

// Mock Data for Follow-ups
const MOCK_TASKS = [
  { id: 1, businessName: "TechHub Solutions", contactName: "Ali", lastContact: "3 days ago", stage: "Follow-up #1", channel: "Email", urgency: "High", due: "Today", score: 85, phone: "03001234567", email: "ali@techhub.com" },
  { id: 2, businessName: "Al-Razi Pharmacy", contactName: "Dr. Hassan", lastContact: "7 days ago", stage: "Follow-up #2", channel: "WhatsApp", urgency: "Medium", due: "Today", score: 71, phone: "03211234567", email: "hassan@alrazi.com" },
  { id: 3, businessName: "Nova Real Estate", contactName: "Zainab", lastContact: "14 days ago", stage: "Final Attempt", channel: "Email", urgency: "High", due: "Today", score: 95, phone: "03331234567", email: "zainab@nova.com" },
  { id: 4, businessName: "Elite Fitness Gym", contactName: "Usman Ali", lastContact: "1 day ago", stage: "Follow-up #1", channel: "WhatsApp", urgency: "Low", due: "Tomorrow", score: 88, phone: "03451234567", email: "usman@elite.com" },
];

export default function FollowUps() {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [draftingTask, setDraftingTask] = useState<number | null>(null);
  const [showDraftModal, setShowDraftModal] = useState(false);
  const [draftMessage, setDraftMessage] = useState("");
  const [activeTaskLead, setActiveTaskLead] = useState<any | null>(null);

  const handleGenerateFollowUp = (task: any) => {
    setDraftingTask(task.id);
    
    setTimeout(() => {
       setActiveTaskLead(task);
       let msg = "";
       if (task.stage === "Follow-up #1") {
          msg = `Assalam o Alaikum! ${task.contactName},\n\nJust checking in since our last conversation. I’ve put together a quick breakdown of how we can improve the local search visibility for ${task.businessName}.\n\nWhen would you have 5 minutes to go over it?\n\nBest,\nFarukh`;
       } else if (task.stage === "Follow-up #2") {
          msg = `Assalam o Alaikum! ${task.contactName},\n\nI don't want to become a nuisance, so this will be my last message. If fixing the local search gaps for ${task.businessName} isn't a priority right now, I completely understand.\n\nIf anything changes, you know where to find me!\n\nBest,\nFarukh`;
       } else {
          msg = `Assalam o Alaikum! ${task.contactName},\n\nHope you're having a great week! Just wanted to circle back on my previous message. Are you still open to seeing how we can plug those search leaks for ${task.businessName}?\n\nThanks,\nFarukh`;
       }

       if (task.channel === "WhatsApp" && task.phone) {
           const cleanNum = task.phone.replace(/\D/g, "");
           const waNum = cleanNum.startsWith("0") ? "92" + cleanNum.substring(1) : cleanNum;
           const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
           window.open(url, "_blank");
           setTasks(prev => prev.filter(t => t.id !== task.id));
           setDraftingTask(null);
       } else {
           setDraftMessage(msg);
           setShowDraftModal(true);
           setDraftingTask(null);
       }
    }, 600);
  };

  const markComplete = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
    setShowDraftModal(false);
  };

  const handleSendAndComplete = (id: number) => {
    const lead = tasks.find(t => t.id === id);
    if (!lead) return;

    if (lead.channel === "WhatsApp" && lead.phone) {
       const cleanNum = lead.phone.replace(/\D/g, "");
       const waNum = cleanNum.startsWith("0") ? "92" + cleanNum.substring(1) : cleanNum;
       const url = `https://wa.me/${waNum}?text=${encodeURIComponent(draftMessage)}`;
       window.open(url, "_blank");
    } else if (lead.channel === "Email" && lead.email) {
       const subject = encodeURIComponent(`Following up: ${lead.businessName} Digital Strategy`);
       const body = encodeURIComponent(draftMessage);
       window.location.href = `mailto:${lead.email}?subject=${subject}&body=${body}`;
    }

    markComplete(id);
  };

  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-gray-50/50 pb-20">
      {/* Topbar */}
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-4 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-emerald-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          <div className="absolute bottom-[-50px] right-[-50px] w-[200px] h-[200px] bg-teal-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-emerald-400 tracking-widest mb-1 uppercase">Pipeline Maintenance</p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Today's Follow-ups</h1>
            </div>
          </div>
          <div className="flex items-center gap-4 self-start md:self-auto relative z-10">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/20 text-emerald-300 font-bold rounded-xl text-sm border border-emerald-500/30 shadow-sm backdrop-blur">
               <CheckCircle2 className="w-4 h-4" /> {tasks.filter(t => t.due === 'Today').length} Tasks Pending
            </div>
          </div>
        </header>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8 max-w-5xl mx-auto w-full">
         
         <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
               <CalendarDays className="w-5 h-5 text-emerald-500" /> Action Required Today
            </h2>
            <div className="flex flex-wrap gap-2">
               <button className="px-3 py-1.5 text-xs font-bold bg-white border border-gray-200 rounded-md text-gray-700 shadow-sm hover:bg-gray-50">Filter: All Channels</button>
               <button className="px-3 py-1.5 text-xs font-bold bg-white border border-gray-200 rounded-md text-gray-700 shadow-sm hover:bg-gray-50">Sort: Urgency</button>
            </div>
         </div>

         <div className="space-y-4">
            {tasks.map(task => (
              <div key={task.id} className={`bg-white rounded-xl border p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm transition-colors hover:border-emerald-300 ${task.due === 'Today' ? 'border-gray-200' : 'border-gray-100 opacity-60'}`}>
                 
                 <div className="flex items-center gap-4 md:gap-6 flex-1 w-full">
                    {/* Urgency Indicator */}
                    <div className="flex flex-col items-center justify-center shrink-0">
                       {task.urgency === 'High' && <AlertCircle className="w-6 h-6 text-red-500" />}
                       {task.urgency === 'Medium' && <Clock className="w-6 h-6 text-orange-400" />}
                       {task.urgency === 'Low' && <CheckCircle2 className="w-6 h-6 text-gray-300" />}
                       <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">{task.due}</span>
                    </div>
                    
                    {/* Details */}
                    <div className="min-w-0">
                       <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-1">
                          <h3 className="font-bold text-gray-900 text-base md:text-lg truncate">{task.businessName}</h3>
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] md:text-xs font-medium whitespace-nowrap">{task.stage}</span>
                       </div>
                       <p className="text-xs md:text-sm text-gray-500 truncate">Contact: <span className="font-semibold text-gray-700">{task.contactName}</span> • Last contact: {task.lastContact}</p>
                    </div>
                 </div>

                 {/* Actions */}
                 <div className="flex items-center gap-3 md:border-l border-gray-100 md:pl-6 pt-4 md:pt-0 w-full md:w-auto justify-end border-t md:border-t-0 mt-2 md:mt-0">
                    <button 
                      onClick={() => handleGenerateFollowUp(task)}
                      disabled={draftingTask === task.id}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-lg text-sm transition-colors border border-emerald-100 disabled:opacity-50 flex-1 md:flex-none"
                    >
                       <Sparkles className="w-4 h-4" /> {draftingTask === task.id ? 'Drafting...' : `Draft ${task.channel}`}
                    </button>
                    <button 
                      onClick={() => markComplete(task.id)}
                      className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-lg transition-colors shrink-0 bg-gray-50 md:bg-transparent"
                      title="Mark as Done"
                    >
                       <CheckCircle2 className="w-5 h-5" />
                    </button>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* AI Draft Modal */}
      {showDraftModal && activeTaskLead && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
           <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              
              <div className="px-4 md:px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-emerald-50/30">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                     {activeTaskLead.channel === 'Email' ? <Mail className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                   </div>
                   <div>
                     <h2 className="text-sm font-bold text-gray-900">AI {activeTaskLead.stage} Draft</h2>
                   </div>
                 </div>
                 <button onClick={() => setShowDraftModal(false)} className="p-1 hover:bg-gray-200 rounded-full text-gray-500 shrink-0">
                   <ArrowLeft className="w-4 h-4 rotate-180" />
                 </button>
              </div>
              
              <div className="p-4 md:p-6 pb-2">
                 <textarea 
                   value={draftMessage}
                   onChange={(e) => setDraftMessage(e.target.value)}
                   className="w-full h-[180px] md:h-[200px] p-4 text-sm text-gray-700 leading-relaxed border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-50 resize-none"
                 />
                 
                 <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center mr-2">AI Tone:</span>
                    <button onClick={() => setDraftMessage(draftMessage + "\n\nP.S. This offer is only valid for this week!")} className="text-xs font-medium bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md transition-colors">Add Urgency</button>
                    <button onClick={() => setDraftMessage("Hi " + activeTaskLead.contactName + ",\n\nJust checking in quickly! Let's connect soon.\n\nBest, Farukh")} className="text-xs font-medium bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-700 px-2.5 py-1 rounded-md transition-colors">Make Shorter</button>
                 </div>
              </div>

              <div className="px-4 md:px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-4 mt-2">
                 <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors">
                    <RotateCw className="w-4 h-4" /> <span className="hidden sm:inline">Regenerate</span>
                 </button>
                 <button 
                   onClick={() => handleSendAndComplete(activeTaskLead.id)}
                   className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-bold shadow-sm transition-colors"
                 >
                    <Send className="w-4 h-4" /> Send via {activeTaskLead.channel}
                 </button>
              </div>
           </div>
         </div>
      )}

    </div>
  );
}
