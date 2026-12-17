"use client";

import { BarChart3, TrendingUp, Users, Target, ArrowUpRight, ArrowDownRight, DollarSign, Activity, Zap, PieChart, Award } from "lucide-react";

export default function ResultsDashboard() {
  return (
    <div className="flex flex-col h-full w-full min-h-screen bg-[#f8fafc] pb-20 font-sans">
      {/* Topbar */}
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-4 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-purple-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          <div className="absolute bottom-[-50px] right-[-50px] w-[200px] h-[200px] bg-fuchsia-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-purple-400 tracking-widest mb-1 uppercase">Executive Overview</p>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Analytics & Results</h1>
            </div>
          </div>
          <div className="flex items-center gap-3 self-start md:self-auto relative z-10">
            <select className="px-4 py-2.5 border border-slate-700 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-purple-500 bg-slate-800/50 hover:bg-slate-800 transition-all cursor-pointer text-white shadow-inner">
               <option>Last 30 Days</option>
               <option>This Quarter</option>
               <option>This Year</option>
            </select>
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-sm transition-all shadow-[0_4px_14px_0_rgba(168,85,247,0.39)] hover:shadow-[0_6px_20px_rgba(168,85,247,0.23)] hover:-translate-y-0.5"
            >
               <BarChart3 className="w-4 h-4" /> Export
            </button>
          </div>
        </header>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8 max-w-[1400px] mx-auto w-full space-y-6 md:space-y-8">
         
         {/* Premium KPIs */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative overflow-hidden group hover:border-green-200 transition-colors">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-100/50 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
               <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-green-500/30">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <span className="flex items-center text-xs font-bold text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full shadow-sm">
                     <ArrowUpRight className="w-3 h-3 mr-1" /> +14.5%
                  </span>
               </div>
               <p className="text-sm font-bold text-gray-500 mb-1 relative z-10 uppercase tracking-wider">Closed Revenue</p>
               <h4 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative z-10 tracking-tight">$12,450</h4>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative overflow-hidden group hover:border-blue-200 transition-colors">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
               <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <Activity className="w-6 h-6" />
                  </div>
                  <span className="flex items-center text-xs font-bold text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full shadow-sm">
                     <ArrowUpRight className="w-3 h-3 mr-1" /> +8.2%
                  </span>
               </div>
               <p className="text-sm font-bold text-gray-500 mb-1 relative z-10 uppercase tracking-wider">Pipeline Value</p>
               <h4 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative z-10 tracking-tight">$38,200</h4>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative overflow-hidden group hover:border-purple-200 transition-colors">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-100/50 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
               <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-400 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="flex items-center text-xs font-bold text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full shadow-sm">
                     <ArrowUpRight className="w-3 h-3 mr-1" /> +24%
                  </span>
               </div>
               <p className="text-sm font-bold text-gray-500 mb-1 relative z-10 uppercase tracking-wider">Leads Discovered</p>
               <h4 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative z-10 tracking-tight">1,204</h4>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative overflow-hidden group hover:border-orange-200 transition-colors">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-orange-100/50 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
               <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="flex items-center text-xs font-bold text-red-700 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full shadow-sm">
                     <ArrowDownRight className="w-3 h-3 mr-1" /> -1.2%
                  </span>
               </div>
               <p className="text-sm font-bold text-gray-500 mb-1 relative z-10 uppercase tracking-wider">Win Rate</p>
               <h4 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative z-10 tracking-tight">3.8%</h4>
            </div>
         </div>

         {/* Charts Row */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Conversion Funnel */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm col-span-1">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="font-extrabold text-gray-900 text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" /> Sales Funnel
                  </h3>
               </div>
               
               <div className="space-y-6 relative before:absolute before:inset-0 before:ml-3 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-gray-200 before:to-transparent before:z-0">
                  
                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-blue-600 transition-colors">1. New</span>
                        <span className="font-extrabold text-gray-900 bg-gray-100 px-2 py-0.5 rounded-md">12,480</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-gray-300 h-full rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-indigo-600 transition-colors">2. Qualified</span>
                        <span className="font-extrabold text-gray-900 bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md">3,240</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-indigo-400 h-full rounded-full transition-all duration-1000" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-yellow-600 transition-colors">3. Contacted</span>
                        <span className="font-extrabold text-gray-900 bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-md">1,820</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-yellow-400 h-full rounded-full transition-all duration-1000 delay-100" style={{ width: '25%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-orange-600 transition-colors">4. Interested</span>
                        <span className="font-extrabold text-gray-900 bg-orange-50 text-orange-700 px-2 py-0.5 rounded-md">840</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-orange-400 h-full rounded-full transition-all duration-1000 delay-150" style={{ width: '15%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-purple-600 transition-colors">5. Meeting</span>
                        <span className="font-extrabold text-gray-900 bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md">312</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-purple-500 h-full rounded-full transition-all duration-1000 delay-200" style={{ width: '8%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-pink-600 transition-colors">6. Proposal</span>
                        <span className="font-extrabold text-gray-900 bg-pink-50 text-pink-700 px-2 py-0.5 rounded-md">214</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-pink-400 h-full rounded-full transition-all duration-1000 delay-300" style={{ width: '5%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between group">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-bold text-gray-700 group-hover:text-green-600 transition-colors">7. Closed Won</span>
                        <span className="font-extrabold text-gray-900 bg-green-50 text-green-700 px-2 py-0.5 rounded-md">84</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-full rounded-full shadow-[0_0_12px_rgba(34,197,94,0.6)] transition-all duration-1000 delay-500" style={{ width: '2%' }}></div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>

            {/* Revenue Bar Chart */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm col-span-1 lg:col-span-2 flex flex-col">
               <div className="flex items-center justify-between mb-8">
                 <h3 className="font-extrabold text-gray-900 text-lg flex items-center gap-2">
                   <BarChart3 className="w-5 h-5 text-indigo-500" /> Revenue Growth (MRR)
                 </h3>
                 <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100">Projected: $15k</span>
               </div>
               
               <div className="flex-1 flex items-end justify-between gap-2 md:gap-4 mt-4 px-2 h-[250px]">
                  {[
                    { val: '$4.2k', pct: '30%', month: 'Feb' },
                    { val: '$5.8k', pct: '40%', month: 'Mar' },
                    { val: '$6.1k', pct: '45%', month: 'Apr' },
                    { val: '$8.4k', pct: '60%', month: 'May' },
                    { val: '$10.2k', pct: '80%', month: 'Jun' }
                  ].map((data, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 flex-1 group relative h-full justify-end">
                       <span className="text-xs font-bold text-gray-500 opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all absolute -top-6 bg-gray-900 group-hover:text-white px-2 py-1 rounded shadow-lg">{data.val}</span>
                       <div className="w-full max-w-[40px] bg-gradient-to-t from-indigo-50 to-indigo-200 rounded-t-xl group-hover:from-indigo-100 group-hover:to-indigo-300 transition-colors" style={{ height: data.pct }}></div>
                       <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">{data.month}</span>
                    </div>
                  ))}
                  
                  {/* Current Month - Highlighted */}
                  <div className="flex flex-col items-center gap-3 flex-1 group relative h-full justify-end">
                     <span className="text-xs font-bold text-white opacity-100 absolute -top-8 bg-purple-600 px-3 py-1.5 rounded-lg shadow-xl shadow-purple-500/30 z-20 whitespace-nowrap">$12.4k</span>
                     <div className="w-full max-w-[48px] bg-gradient-to-t from-purple-500 to-indigo-500 rounded-t-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] relative overflow-hidden z-10" style={{ height: '100%' }}>
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent"></div>
                     </div>
                     <span className="text-xs text-purple-700 font-extrabold uppercase tracking-wider bg-purple-50 px-3 py-1 rounded-full">Jul</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Bottom Row */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Recent Wins */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
               <div className="px-6 md:px-8 py-5 border-b border-gray-50 flex justify-between items-center bg-white">
                 <h3 className="font-extrabold text-gray-900 text-lg flex items-center gap-2">
                   <Award className="w-5 h-5 text-yellow-500" /> Recent Wins
                 </h3>
                 <button className="text-sm font-bold text-purple-600 hover:text-purple-700 bg-purple-50 px-3 py-1 rounded-lg">View All</button>
               </div>
               <div className="divide-y divide-gray-50 flex-1">
                  {[
                    { name: 'Nova Real Estate', niche: 'Real Estate', value: '$4,000/mo', date: 'Today', icon: '🏢', color: 'from-blue-100 to-blue-50', text: 'text-blue-700' },
                    { name: 'Apex Dental Associates', niche: 'Dental Clinic', value: '$1,200/mo', date: 'Yesterday', icon: '🦷', color: 'from-emerald-100 to-emerald-50', text: 'text-emerald-700' },
                    { name: 'TechHub Solutions', niche: 'Software House', value: '$2,500/mo', date: 'Jul 24', icon: '💻', color: 'from-indigo-100 to-indigo-50', text: 'text-indigo-700' },
                  ].map((win, i) => (
                    <div key={i} className="px-6 md:px-8 py-5 flex items-center justify-between hover:bg-gray-50/50 transition-colors group">
                       <div className="flex items-center gap-4 md:gap-5">
                          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${win.color} ${win.text} flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform`}>
                            {win.icon}
                          </div>
                          <div>
                             <h4 className="font-extrabold text-gray-900 text-base">{win.name}</h4>
                             <p className="text-xs font-medium text-gray-500 mt-0.5">{win.niche} • Closed {win.date}</p>
                          </div>
                       </div>
                       <div className="text-right bg-gray-50 px-3 py-2 rounded-xl group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-gray-100">
                          <div className="font-extrabold text-gray-900">{win.value}</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Niche Performance (New Section) */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
               <div className="px-6 md:px-8 py-5 border-b border-gray-50 flex justify-between items-center bg-white">
                 <h3 className="font-extrabold text-gray-900 text-lg flex items-center gap-2">
                   <PieChart className="w-5 h-5 text-blue-500" /> Niche Performance
                 </h3>
               </div>
               <div className="p-6 md:p-8 flex-1 flex flex-col justify-center space-y-6">
                  {[
                    { name: 'Hospitals & Clinics', value: '45%', color: 'bg-emerald-500' },
                    { name: 'Real Estate', value: '30%', color: 'bg-blue-500' },
                    { name: 'Software Houses', value: '15%', color: 'bg-indigo-500' },
                    { name: 'Gyms & Fitness', value: '10%', color: 'bg-orange-400' },
                  ].map((niche, i) => (
                    <div key={i}>
                       <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2">
                             <div className={`w-3 h-3 rounded-full ${niche.color} shadow-sm`}></div>
                             <span className="font-bold text-gray-700 text-sm">{niche.name}</span>
                          </div>
                          <span className="font-extrabold text-gray-900">{niche.value}</span>
                       </div>
                       <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className={`${niche.color} h-full rounded-full`} style={{ width: niche.value }}></div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
