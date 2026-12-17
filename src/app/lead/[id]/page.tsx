"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Building2, 
  MapPin, 
  Phone, 
  Globe, 
  Mail, 
  Calendar,
  CheckCircle2,
  Activity,
  Zap,
  Clock,
  MessageSquare,
  FileText,
  Star
} from "lucide-react";

export default function LeadProfile({ params }: { params: { id: string } }) {
  // Mock Data for pitch
  const lead = {
    id: params.id,
    businessName: "Lahore General Hospital",
    category: "Hospital",
    address: "Ferozepur Road, Lahore",
    phone: "042-99264036",
    website: "lgh.punjab.gov.pk",
    email: "info@lgh.punjab.gov.pk",
    opportunityScore: 85,
    status: "Qualified",
    createdAt: "2023-10-25T10:00:00Z",
    owner: "Farukh Habib",
    value: "$1,200/mo"
  };

  const aiIntelligence = {
    summary: "High volume of patients but poor digital presence. High probability of closing a CRM + Appointment Booking system.",
    strengths: ["Established brand", "High daily traffic", "Government backed"],
    weaknesses: ["No online booking", "Outdated website", "Poor Google Reviews management"],
    talkingPoints: [
      "Mention how an automated booking system can reduce front-desk chaos.",
      "Highlight the ROI of managing Google Reviews to build patient trust.",
      "Pitch a modern, mobile-friendly website redesign."
    ]
  };

  const [activeTab, setActiveTab] = useState("activity");

  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-gray-50 pb-20 overflow-y-auto">
      
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-4 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-blue-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <Link href="/lead-pipeline" className="p-2.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all text-white shrink-0 shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <p className="text-[10px] font-extrabold text-blue-400 tracking-widest mb-1 uppercase flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> Lead Profile
              </p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">{lead.businessName}</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-bold flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-400"></div> {lead.status}
            </div>
            <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md">
               Edit Lead
            </button>
          </div>
        </header>
      </div>

      <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Left Column: Details & Intelligence */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Quick Actions */}
          <div className="bg-white p-4 rounded-3xl border border-gray-200/60 shadow-sm flex items-center justify-between">
             <button className="flex-1 flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-2xl transition-colors group">
               <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                 <Phone className="w-5 h-5" />
               </div>
               <span className="text-xs font-bold text-gray-600">Call</span>
             </button>
             <button className="flex-1 flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-2xl transition-colors group">
               <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                 <Mail className="w-5 h-5" />
               </div>
               <span className="text-xs font-bold text-gray-600">Email</span>
             </button>
             <button className="flex-1 flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-2xl transition-colors group">
               <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                 <Calendar className="w-5 h-5" />
               </div>
               <span className="text-xs font-bold text-gray-600">Meeting</span>
             </button>
             <button className="flex-1 flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-2xl transition-colors group">
               <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                 <FileText className="w-5 h-5" />
               </div>
               <span className="text-xs font-bold text-gray-600">Audit</span>
             </button>
          </div>

          {/* Lead Details */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200/60 shadow-sm">
             <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
               <Building2 className="w-5 h-5 text-gray-400" /> Lead Information
             </h3>
             <div className="space-y-4">
               <div>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Category</p>
                 <p className="font-medium text-gray-900">{lead.category}</p>
               </div>
               <div>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                 <p className="font-medium text-blue-600">{lead.phone}</p>
               </div>
               <div>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email</p>
                 <p className="font-medium text-gray-900">{lead.email}</p>
               </div>
               <div>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Website</p>
                 <p className="font-medium text-blue-600">{lead.website}</p>
               </div>
               <div>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Address</p>
                 <p className="font-medium text-gray-900 flex items-start gap-1">
                   <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" /> {lead.address}
                 </p>
               </div>
             </div>
             
             <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Owner</p>
                  <p className="font-bold text-gray-900 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-600">FH</div>
                    {lead.owner}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Est. Value</p>
                  <p className="font-bold text-emerald-600">{lead.value}</p>
                </div>
             </div>
          </div>

          {/* AI Intelligence */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-3xl shadow-lg relative overflow-hidden">
             <div className="absolute top-[-20px] right-[-20px] opacity-10">
               <Zap className="w-32 h-32 text-white" />
             </div>
             
             <div className="relative z-10 flex justify-between items-start mb-6">
               <h3 className="text-lg font-bold text-white flex items-center gap-2">
                 <Zap className="w-5 h-5 text-indigo-400" /> AI Sales Intelligence
               </h3>
               <div className="bg-white/10 backdrop-blur px-3 py-1 rounded-xl border border-white/10 text-center">
                 <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">Score</p>
                 <p className="text-2xl font-black text-white">{lead.opportunityScore}</p>
               </div>
             </div>

             <div className="relative z-10 space-y-5">
               <div>
                 <p className="text-sm text-indigo-100 leading-relaxed font-medium">
                   {aiIntelligence.summary}
                 </p>
               </div>
               
               <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                 <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">AI Talking Points</p>
                 <ul className="space-y-2">
                   {aiIntelligence.talkingPoints.map((point, idx) => (
                     <li key={idx} className="flex gap-2 text-sm text-white">
                       <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> {point}
                     </li>
                   ))}
                 </ul>
               </div>
             </div>
          </div>

        </div>

        {/* Right Column: Activity Timeline */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200/60 shadow-sm flex flex-col h-[800px]">
           <div className="p-6 border-b border-gray-100">
             <h3 className="text-xl font-bold text-gray-900 mb-6">Activity Timeline</h3>
             
             <div className="flex gap-2 p-1 bg-gray-100/80 rounded-xl w-fit">
               <button 
                 onClick={() => setActiveTab('activity')}
                 className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'activity' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 All Activity
               </button>
               <button 
                 onClick={() => setActiveTab('notes')}
                 className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'notes' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 Notes
               </button>
               <button 
                 onClick={() => setActiveTab('emails')}
                 className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'emails' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 Emails
               </button>
             </div>
           </div>

           {/* Add Note Input */}
           <div className="p-6 border-b border-gray-100 bg-gray-50/50">
             <div className="flex gap-3">
               <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">
                 FH
               </div>
               <div className="flex-1 relative">
                 <textarea 
                   placeholder="Log a call, meeting, or add a note..."
                   className="w-full bg-white border border-gray-200 rounded-2xl p-4 pr-12 text-sm text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 resize-none h-[100px]"
                 />
                 <button className="absolute bottom-4 right-4 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors">
                   <MessageSquare className="w-4 h-4" />
                 </button>
               </div>
             </div>
           </div>

           {/* Timeline Feed */}
           <div className="flex-1 overflow-y-auto p-6 space-y-8">
             
             {/* Note Event */}
             <div className="flex gap-4">
               <div className="flex flex-col items-center">
                 <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center shrink-0 z-10 ring-4 ring-white">
                   <MessageSquare className="w-5 h-5" />
                 </div>
                 <div className="w-px h-full bg-gray-200 my-2"></div>
               </div>
               <div className="flex-1 pb-4">
                 <div className="flex items-center justify-between mb-1">
                   <p className="text-sm font-bold text-gray-900">Note Added <span className="font-normal text-gray-500">by Farukh Habib</span></p>
                   <span className="text-xs font-medium text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> 2 hours ago</span>
                 </div>
                 <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-sm text-gray-700 mt-2">
                   Called the front desk, they mentioned the manager is available tomorrow at 10 AM. Need to pitch the CRM demo.
                 </div>
               </div>
             </div>

             {/* Email Event */}
             <div className="flex gap-4">
               <div className="flex flex-col items-center">
                 <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 z-10 ring-4 ring-white">
                   <Mail className="w-5 h-5" />
                 </div>
                 <div className="w-px h-full bg-gray-200 my-2"></div>
               </div>
               <div className="flex-1 pb-4">
                 <div className="flex items-center justify-between mb-1">
                   <p className="text-sm font-bold text-gray-900">Email Sent <span className="font-normal text-gray-500">to info@lgh.punjab.gov.pk</span></p>
                   <span className="text-xs font-medium text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Yesterday</span>
                 </div>
                 <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mt-2">
                   <p className="text-sm font-bold text-gray-900 mb-2 border-b border-gray-100 pb-2">Subject: Automating Patient Appointments at LGH</p>
                   <p className="text-sm text-gray-600 line-clamp-2">
                     Hi Team, I noticed your website currently doesn't offer online bookings. We at Maven IT Hub specialize in CRM systems for hospitals...
                   </p>
                 </div>
               </div>
             </div>

             {/* Audit Event */}
             <div className="flex gap-4">
               <div className="flex flex-col items-center">
                 <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 z-10 ring-4 ring-white">
                   <FileText className="w-5 h-5" />
                 </div>
                 <div className="w-px h-full bg-gray-200 my-2"></div>
               </div>
               <div className="flex-1 pb-4">
                 <div className="flex items-center justify-between mb-1">
                   <p className="text-sm font-bold text-gray-900">AI Audit Generated <span className="font-normal text-gray-500">by System</span></p>
                   <span className="text-xs font-medium text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Oct 25, 2023</span>
                 </div>
                 <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 text-sm text-gray-700 mt-2 flex items-center gap-3">
                   <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center font-black text-emerald-600 shadow-sm">
                     85
                   </div>
                   <div>
                     <p className="font-bold text-gray-900">Digital Opportunity Score: High</p>
                     <p className="text-xs text-gray-500">Identified massive gaps in digital presence.</p>
                   </div>
                   <button className="ml-auto text-emerald-600 text-xs font-bold hover:underline">View Report</button>
                 </div>
               </div>
             </div>

             {/* Creation Event */}
             <div className="flex gap-4">
               <div className="flex flex-col items-center">
                 <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 z-10 ring-4 ring-white">
                   <Star className="w-5 h-5" />
                 </div>
               </div>
               <div className="flex-1 pb-4">
                 <div className="flex items-center justify-between mb-1">
                   <p className="text-sm font-bold text-gray-900">Lead Discovered <span className="font-normal text-gray-500">via Map Scraping</span></p>
                   <span className="text-xs font-medium text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Oct 25, 2023</span>
                 </div>
               </div>
             </div>

           </div>
        </div>

      </div>
    </div>
  );
}
