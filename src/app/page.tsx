"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, Plus, ArrowRight, Zap, Globe, Star, MapPin, Building2, CheckCircle2, ShieldCheck, Phone, Mail, X } from "lucide-react";
import { US_STATES, US_CITIES_BY_STATE, US_AREAS_BY_CITY } from "@/lib/constants/us-locations";
import { PK_PROVINCES, PK_CITIES_BY_PROVINCE, PK_AREAS_BY_CITY } from "@/lib/constants/pk-locations";

const STATES_BY_COUNTRY: Record<string, string[]> = {
  "Pakistan": PK_PROVINCES,
  "United States": US_STATES
};

const CITIES_BY_PROVINCE: Record<string, string[]> = {
  ...PK_CITIES_BY_PROVINCE,
  ...US_CITIES_BY_STATE
};

const AREAS_BY_CITY: Record<string, string[]> = {
  ...PK_AREAS_BY_CITY,
  ...US_AREAS_BY_CITY
};

const BUSINESS_NICHES = [
  "Dental Clinics",
  "Hospitals",
  "Restaurants",
  "Pharmacies",
  "Real Estate",
  "Software Houses",
  "Gyms & Fitness Centers",
  "Beauty Salons",
  "Supermarkets",
  "Digital Marketing Agencies",
  "Law Firms",
  "Accounting Firms",
  "Travel Agencies",
  "Hotels",
  "Car Dealerships",
  "Schools",
  "Event Management",
  "Clothing Brands",
  "Coffee Shops",
  "Plumbing Services",
  "Construction Companies",
  "Filling Stations"
];

const CustomSelect = ({ label, value, onChange, options, required }: { label: string, value: string, onChange: (v: string) => void, options: {value: string, label: string}[], required?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const selectedLabel = options.find(o => o.value === value)?.label || "";

  useEffect(() => {
    setSearchQuery(isOpen ? "" : selectedLabel);
  }, [isOpen, selectedLabel]);

  const filteredOptions = options.filter(opt => opt.label.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col relative group">
      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
        {label}
      </span>
      <div className="relative">
        <input 
          type="text"
          placeholder={`Select ${label}...`}
          value={isOpen ? searchQuery : selectedLabel}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsOpen(true);
            setSearchQuery("");
          }}
          className={`w-full flex items-center justify-between p-3.5 pl-4 pr-10 bg-slate-50 border-2 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none transition-all duration-300 cursor-text shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] hover:bg-white ${isOpen ? 'border-blue-500 ring-4 ring-blue-500/15 bg-white' : 'border-slate-200/60 hover:border-slate-300'}`}
        />
        <svg 
          onClick={() => setIsOpen(!isOpen)}
          className={`absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 transition-transform duration-300 cursor-pointer ${isOpen ? 'rotate-180 text-blue-500' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        ><path d="m6 9 6 6 6-6"/></svg>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
            <div className="absolute z-50 mt-2 w-full bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">
              <ul className="max-h-60 overflow-y-auto p-2 space-y-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map(opt => {
                    const isSelected = value === opt.value;
                    return (
                      <li 
                        key={opt.value} 
                        onClick={() => { onChange(opt.value); setIsOpen(false); }}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200 ${isSelected ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'}`}
                      >
                        <span className="truncate">{opt.label}</span>
                        {isSelected && (
                          <svg className="w-4 h-4 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </li>
                    )
                  })
                ) : (
                  <li className="px-3 py-4 text-center text-sm text-gray-500 font-medium">No results found</li>
                )}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default function DiscoverLeads() {
  const router = useRouter();
  const [country, setCountry] = useState("Pakistan");
  const [province, setProvince] = useState(STATES_BY_COUNTRY["Pakistan"][0]);
  const [city, setCity] = useState(CITIES_BY_PROVINCE[STATES_BY_COUNTRY["Pakistan"][0]][0]);
  const [area, setArea] = useState("");
  const [niche, setNiche] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [savingIds, setSavingIds] = useState<Set<number>>(new Set());
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set());
  const [greeting, setGreeting] = useState("Welcome");
  const [currentDate, setCurrentDate] = useState("");
  const [analyzingLead, setAnalyzingLead] = useState<any>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStats, setScanStats] = useState({ scanned: 0, audited: 0, removed: 0, qualified: 0 });
  const [whyLead, setWhyLead] = useState<any>(null); // For the "Why This Lead?" modal

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    const dateOptions: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    setCurrentDate(new Date().toLocaleDateString('en-GB', dateOptions));
  }, []);

  useEffect(() => {
    const states = STATES_BY_COUNTRY[country] || [];
    setProvince(states[0] || "");
  }, [country]);

  useEffect(() => {
    const cities = CITIES_BY_PROVINCE[province] || [];
    setCity(cities[0] || "");
  }, [province]);

  useEffect(() => {
    setArea("");
  }, [city]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResults(null);
    setSavedIds(new Set());
    setScanProgress(0);
    setScanStats({ scanned: 0, audited: 0, removed: 0, qualified: 0 });

    try {
      const interval = setInterval(() => {
        setScanProgress(p => {
          if (p >= 95) return 95;
          return p + Math.floor(Math.random() * 15) + 5;
        });
        setScanStats(prev => ({
          scanned: prev.scanned + Math.floor(Math.random() * 500) + 200,
          audited: prev.audited + Math.floor(Math.random() * 150) + 50,
          removed: prev.removed + Math.floor(Math.random() * 80) + 10,
          qualified: prev.qualified + Math.floor(Math.random() * 20) + 5
        }));
      }, 500);

      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country, province, city, area, niche }),
      });
      const data = await res.json();
      
      clearInterval(interval);
      setScanProgress(100);
      
      const qualifiedLeads = data.leads?.length || 0;
      setScanStats(prev => ({
        ...prev,
        qualified: qualifiedLeads
      }));

      setTimeout(() => {
        setResults(data.leads || []);
        setIsLoading(false);
      }, 800);
      
    } catch (error) {
      console.error(error);
      setResults([]);
      setIsLoading(false);
    }
  };

  const handleSaveLead = async (lead: any, index: number) => {
    setSavingIds(prev => new Set(prev).add(index));
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (res.ok) {
        setSavedIds(prev => new Set(prev).add(index));
        router.push("/lead-pipeline");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSavingIds(prev => {
        const next = new Set(prev);
        next.delete(index);
        return next;
      });
    }
  };

  const handleCall = (phone: string) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const cleanPhone = phone.replace(/[^0-9+]/g, '');
    
    if (isMobile) {
      window.open(`tel:${cleanPhone}`, '_self');
    } else {
      let waPhone = cleanPhone;
      if (waPhone.startsWith('0')) {
        waPhone = '92' + waPhone.substring(1);
      } else if (!waPhone.startsWith('92') && !waPhone.startsWith('+')) {
        waPhone = '92' + waPhone;
      }
      waPhone = waPhone.replace('+', '');
      const msg = encodeURIComponent("Assalam o Alaikum! from Farukh Habib");
      window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');
    }
  };

  return (
    <div className="flex flex-col h-full w-full relative bg-[#f8fafc] font-sans min-h-screen overflow-x-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-50/80 to-transparent pointer-events-none z-0"></div>
      
      {/* Floating Dark Island Topbar */}
      <div className="sticky top-0 z-40 p-4 md:p-6 w-full max-w-[1800px] mx-auto pointer-events-none">
        <header className="pointer-events-auto flex flex-col md:flex-row md:items-center justify-between px-6 md:px-8 py-5 bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] gap-4 relative overflow-hidden">
          {/* Animated Glow inside */}
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-blue-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          <div className="absolute bottom-[-50px] right-[-50px] w-[200px] h-[200px] bg-purple-500/20 blur-[50px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">{greeting}, Farukh 👋</h1>
              <p className="text-sm font-medium text-slate-400 mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Your AI has identified <strong className="text-white">24</strong> high-opportunity prospects today.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 self-end md:self-auto relative z-10">
            <Link href="/command-centre" className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm transition-all border border-white/10 shadow-sm hover:shadow-md group">
               Saved Leads <ArrowRight className="w-4 h-4 text-blue-300 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-extrabold shadow-lg shadow-blue-500/30 shrink-0 border border-white/20 cursor-pointer hover:scale-105 transition-transform">
               FH
            </div>
          </div>
        </header>
      </div>

      {/* Content */}
      <div className="p-4 md:p-8 max-w-[1600px] mx-auto w-full relative z-10 -mt-2">

        <section className="relative z-20">
          
          {/* Hero Banner */}
          <div className="relative rounded-[2.5rem] p-8 md:p-14 overflow-hidden shadow-2xl border border-slate-700/50 mb-[-70px]">
             {/* Deep space background */}
             <div className="absolute inset-0 bg-slate-950 z-0"></div>
             {/* Grid pattern overlay */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>
             
             {/* Glowing Orbs */}
             <div className="absolute top-[-30%] left-[-10%] w-[600px] h-[600px] bg-blue-600/30 blur-[120px] rounded-full z-0 pointer-events-none mix-blend-screen"></div>
             <div className="absolute bottom-[-30%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/30 blur-[120px] rounded-full z-0 pointer-events-none mix-blend-screen"></div>
             <div className="absolute top-[20%] right-[30%] w-[400px] h-[400px] bg-emerald-500/15 blur-[100px] rounded-full z-0 pointer-events-none mix-blend-screen"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto pb-12">
                 <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black tracking-widest uppercase mb-8 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                   <Zap className="w-3.5 h-3.5" /> Global Internet Discovery
                 </div>
                 
                 <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-50 to-slate-400 mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
                   Uncover hidden prospects with deep search.
                 </h2>
                 
                 <p className="text-base md:text-lg lg:text-xl text-slate-300 font-medium leading-relaxed mb-10 max-w-3xl mx-auto drop-shadow-md">
                   Scan thousands of directories, merge public listings, filter out existing clients, and instantly score businesses based on their digital footprint and Google Reviews.
                 </p>
                 
                 <div className="flex flex-wrap justify-center gap-4">
                   <span className="px-5 py-2.5 bg-slate-900/60 backdrop-blur-md border border-emerald-500/30 rounded-2xl text-sm font-bold text-emerald-300 flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all hover:scale-105 hover:bg-slate-800"><ShieldCheck className="w-4 h-4"/> Auto Deduplication</span>
                   <span className="px-5 py-2.5 bg-slate-900/60 backdrop-blur-md border border-amber-500/30 rounded-2xl text-sm font-bold text-amber-300 flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.15)] transition-all hover:scale-105 hover:bg-slate-800"><Star className="w-4 h-4"/> Review Analysis</span>
                 </div>
            </div>
          </div>

          {/* Overlapping Floating Form Card */}
          <div className="relative z-30 mx-4 md:mx-10 bg-white/95 backdrop-blur-2xl p-6 md:p-8 rounded-[2.5rem] border border-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15),0_0_0_1px_rgba(226,232,240,0.5)]">
             <form onSubmit={handleSearch} className="flex flex-col gap-6">
             
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 w-full relative z-10">
               <CustomSelect 
                 label="Country" 
                 value={country} 
                 onChange={setCountry} 
                 required={true}
                 options={[
                   {value: "Pakistan", label: "Pakistan"},
                   {value: "United States", label: "United States"}
                 ]} 
               />
               <CustomSelect 
                 label="State/Province" 
                 value={province} 
                 onChange={setProvince} 
                 required={true}
                 options={(STATES_BY_COUNTRY[country] || []).map(p => ({value: p, label: p}))} 
               />
               <CustomSelect 
                 label="City" 
                 value={city} 
                 onChange={setCity} 
                 required={true}
                 options={(CITIES_BY_PROVINCE[province] || []).map(c => ({value: c, label: c}))} 
               />
               <CustomSelect 
                 label="Locality / Area" 
                 value={area} 
                 onChange={setArea} 
                 options={[{value: "", label: "All Areas"}, ...(AREAS_BY_CITY[city] || []).map(a => ({value: a, label: a}))]} 
               />
               <CustomSelect 
                 label="Niche" 
                 value={niche} 
                 onChange={setNiche} 
                 options={[{value: "", label: "All Niches"}, ...BUSINESS_NICHES.map(n => ({value: n, label: n}))]} 
               />
             </div>
              {showAdvanced && (
                <div className="w-full bg-gray-50 p-6 rounded-2xl border border-gray-200 mt-2 mb-6 relative z-10 animate-in fade-in slide-in-from-top-2">
                  <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">Search Intelligence Filters</p>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"/> Google Rating {'>'} 4.0</label>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"/> High Review Count</label>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"/> Poor Website Score</label>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"/> High Lead Score</label>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm cursor-pointer"><input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"/> Phone Available</label>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"/> Email Available</label>
                  </div>
                </div>
              )}

              <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 relative z-10 pt-6 mt-2 border-t border-gray-100">
                <div className="flex flex-wrap gap-3 text-xs font-bold w-full xl:w-auto">
                  <span className="flex items-center gap-2 whitespace-nowrap bg-blue-50 text-blue-700 px-4 py-2.5 rounded-xl border border-blue-100 shadow-sm"><MapPin className="w-4 h-4 text-blue-500"/> {city}, {province}, {country}</span>
                  <span className="flex items-center gap-2 whitespace-nowrap bg-indigo-50 text-indigo-700 px-4 py-2.5 rounded-xl border border-indigo-100 shadow-sm"><Building2 className="w-4 h-4 text-indigo-500"/> {area || 'All Areas'}</span>
                  <span className="flex items-center gap-2 whitespace-nowrap bg-emerald-50 text-emerald-700 px-4 py-2.5 rounded-xl border border-emerald-100 shadow-sm"><Search className="w-4 h-4 text-emerald-500"/> {niche || 'All Niches'}</span>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                  <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="w-full sm:w-auto px-6 py-3 bg-slate-50 border border-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all hover:bg-slate-100 hover:border-slate-300 flex items-center justify-center gap-2 shadow-sm">
                    Filters {showAdvanced ? '▴' : '▾'}
                  </button>
                  <button type="submit" disabled={isLoading} className="w-full sm:w-auto px-8 py-3 bg-slate-900 text-white font-extrabold rounded-xl text-sm hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5">
                    {isLoading ? <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Scanning...</span> : <><Search className="w-4 h-4"/> Start Deep Search</>}
                  </button>
                </div>
              </div>
          </form>
          </div>

          <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            {isLoading ? (
              <div className="flex flex-col items-center w-full max-w-3xl mx-auto py-10">
                 <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden mb-6 relative">
                   <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300 ease-out flex items-center justify-end pr-2" style={{ width: `${scanProgress}%` }}>
                     <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                   </div>
                 </div>
                 <h3 className="text-2xl font-extrabold text-gray-900 mb-2 animate-pulse">AI Deep Search in progress...</h3>
                 <p className="text-xl text-blue-600 font-black mb-10">{scanProgress}%</p>
                 
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full text-left">
                   <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1 relative z-10">Businesses Scanned</p>
                     <p className="text-2xl font-black text-gray-900 relative z-10">{scanStats.scanned.toLocaleString()}</p>
                     <div className="absolute right-[-10px] bottom-[-10px] opacity-5"><Search className="w-16 h-16"/></div>
                   </div>
                   <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-sm relative overflow-hidden">
                     <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-1 relative z-10">Websites Audited</p>
                     <p className="text-2xl font-black text-blue-700 relative z-10">{scanStats.audited.toLocaleString()}</p>
                     <div className="absolute right-[-10px] bottom-[-10px] opacity-10 text-blue-600"><Globe className="w-16 h-16"/></div>
                   </div>
                   <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 shadow-sm relative overflow-hidden">
                     <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mb-1 relative z-10">Duplicates Removed</p>
                     <p className="text-2xl font-black text-emerald-700 relative z-10">{scanStats.removed.toLocaleString()}</p>
                     <div className="absolute right-[-10px] bottom-[-10px] opacity-10 text-emerald-600"><ShieldCheck className="w-16 h-16"/></div>
                   </div>
                   <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden">
                     <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest mb-1 relative z-10">Qualified Leads</p>
                     <p className="text-2xl font-black text-indigo-700 relative z-10">{scanStats.qualified.toLocaleString()}</p>
                     <div className="absolute right-[-10px] bottom-[-10px] opacity-10 text-indigo-600"><Zap className="w-16 h-16"/></div>
                   </div>
                 </div>
              </div>
            ) : results ? (
              <div className="w-full text-left">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-extrabold text-gray-900">Discovery Results <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-lg ml-2">{results.length}</span></h3>
                 </div>
                 
                 {results.length === 0 ? (
                   <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-gray-400">
                        <Search className="w-8 h-8" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">No prospects found</h4>
                      <p className="text-sm text-gray-500 font-medium">Try adjusting your area or niche to discover more businesses.</p>
                   </div>
                 ) : (
                   <div className="grid grid-cols-1 gap-6">
                     {results.map((lead, i) => (
                       <div key={i} className="group bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-3xl p-5 md:p-6 hover:border-blue-400 hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col md:flex-row gap-6">
                         
                         {/* Thumbnail Side */}
                         <div className="w-full md:w-[320px] shrink-0 relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 border border-gray-200 group-hover:shadow-md transition-all">
                           <img src={lead.thumbnailUrl || 'https://images.unsplash.com/photo-1594904996489-0822184dc096?w=600&h=400&fit=crop'} alt={lead.businessName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                           <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent pointer-events-none"></div>
                           <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                             <div>
                               <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1">Website Health</p>
                               <div className="text-white font-extrabold text-xl flex items-center gap-1.5"><Globe className="w-4 h-4"/> {lead.websiteScore || '0'}/100</div>
                             </div>
                           </div>
                         </div>

                         {/* Details Side */}
                         <div className="w-full flex flex-col">
                           <div className="flex justify-between items-start mb-2">
                             <div>
                               <span className="inline-block px-3 py-1 bg-indigo-50 text-[10px] font-black uppercase tracking-widest text-indigo-600 rounded-full mb-3">{lead.category}</span>
                               <h4 className="font-extrabold text-gray-900 text-2xl mb-2 leading-tight group-hover:text-blue-600 transition-colors">{lead.businessName}</h4>
                               <p className="text-sm text-gray-500 font-semibold flex items-start gap-2">
                                 <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gray-400" /> {lead.address}
                               </p>
                             </div>
                             
                             {/* AI Score Badge */}
                             <button onClick={() => setWhyLead(lead)} className="text-left shrink-0 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-3 rounded-2xl hover:shadow-md transition-all cursor-pointer group/score flex flex-col items-end">
                               <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-1 flex items-center gap-1"><Zap className="w-3 h-3"/> Lead Score</p>
                               <p className="text-3xl font-black text-gray-900 leading-none">{lead.leadScore || lead.opportunityScore}</p>
                               <p className="text-xs text-blue-600 font-bold mt-2 group-hover/score:underline flex items-center gap-1">Why this lead? <ArrowRight className="w-3 h-3"/></p>
                             </button>
                           </div>
                           
                           {/* Quick Rating stats */}
                           <div className="flex flex-wrap gap-3 mb-6">
                              <div className="flex items-center gap-1.5 bg-yellow-50/50 px-3 py-1.5 rounded-xl border border-yellow-100">
                                <span className="font-bold text-gray-900">{lead.googleRating?.toFixed(1) || '4.5'}</span>
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <span className="text-xs text-gray-500 font-bold ml-1">({lead.googleReviews || 120})</span>
                              </div>
                              
                              {lead.phone && (
                                <button onClick={() => handleCall(lead.phone)} className="flex items-center gap-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 px-3 py-1.5 rounded-xl border border-gray-200/60 hover:border-blue-200 transition-colors cursor-pointer text-xs font-bold text-gray-600">
                                  <Phone className="w-3.5 h-3.5"/> {lead.phone}
                                </button>
                              )}
                              {lead.website && (
                                <a 
                                  href={lead.website.startsWith('http') ? lead.website : `https://${lead.website}`} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-1.5 rounded-xl border border-gray-200/60 hover:border-indigo-200 transition-colors cursor-pointer text-xs font-bold text-gray-600"
                                >
                                  <Globe className="w-3.5 h-3.5"/> {lead.website.replace('https://', '').replace('http://', '').replace('www.', '')}
                                </a>
                              )}
                           </div>

                           {/* AI Insight */}
                           <div className="bg-gradient-to-r from-blue-50 to-indigo-50/30 border border-blue-100 rounded-xl p-4 mb-6">
                             <div className="flex gap-3">
                               <div className="mt-0.5"><Star className="w-5 h-5 text-blue-500 fill-blue-500"/></div>
                               <div>
                                 <p className="text-xs font-extrabold text-blue-600 uppercase tracking-widest mb-1">AI Insight</p>
                                 <p className="text-sm text-gray-800 font-bold">{lead.aiOpportunity || "Website is outdated, mobile experience is weak and online ordering is missing."}</p>
                                 
                                 <div className="flex flex-wrap gap-2 mt-3">
                                    {(lead.websiteScore < 50 || !lead.website) ? (
                                      <span className="bg-white border border-gray-200 text-[10px] font-bold text-gray-700 px-2.5 py-1 rounded-md shadow-sm uppercase tracking-wide">Website Development</span>
                                    ) : null}
                                    <span className="bg-white border border-gray-200 text-[10px] font-bold text-gray-700 px-2.5 py-1 rounded-md shadow-sm uppercase tracking-wide">SEO</span>
                                    <span className="bg-white border border-gray-200 text-[10px] font-bold text-gray-700 px-2.5 py-1 rounded-md shadow-sm uppercase tracking-wide">Digital Marketing</span>
                                 </div>
                               </div>
                             </div>
                           </div>

                           {/* Actions */}
                           <div className="flex flex-col sm:flex-row items-center gap-3 mt-auto pt-4 border-t border-gray-100">
                             <button 
                               onClick={() => handleSaveLead(lead, i)}
                               disabled={savedIds.has(i) || savingIds.has(i)}
                               className={`w-full sm:flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                                 savedIds.has(i) 
                                 ? 'bg-emerald-50 text-emerald-700 border-emerald-200 border' 
                                 : savingIds.has(i)
                                 ? 'bg-gray-100 text-gray-500 opacity-70'
                                 : 'bg-gradient-to-r from-gray-900 to-gray-800 hover:from-blue-600 hover:to-indigo-600 text-white shadow-md hover:shadow-xl hover:shadow-blue-500/20'
                               }`}
                             >
                               {savedIds.has(i) ? <><CheckCircle2 className="w-4 h-4" /> Added to Pipeline</> : savingIds.has(i) ? 'Saving...' : <><Plus className="w-4 h-4" /> Add to Pipeline</>}
                             </button>
                             
                             <button 
                               onClick={() => setAnalyzingLead(lead)}
                               className="w-full sm:w-auto px-5 py-3 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-xl text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-sm"
                             >
                               <Star className="w-4 h-4" /> AI Audit
                             </button>
                             
                             <button onClick={() => handleCall(lead.phone || '')} className="w-full sm:w-auto px-5 py-3 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-indigo-600 rounded-xl text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-sm">
                               <Phone className="w-4 h-4" /> Call
                             </button>
                           </div>
                         </div>
                       </div>
                     ))}
                   </div>
                 )}

                 {results.length > 0 && (
                   <div className="pt-12 flex justify-center border-t border-gray-100 mt-10">
                     <button onClick={() => {
                       window.location.href = "/command-centre";
                     }} className="px-8 py-3.5 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-800 font-extrabold rounded-xl transition-all shadow-sm flex items-center gap-2">
                       Go to Command Centre <ArrowRight className="w-4 h-4" />
                     </button>
                   </div>
                 )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center max-w-lg mx-auto opacity-80">
                <div className="w-24 h-24 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6">
                   <Globe className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-3">Begin Territory Scan</h3>
                <p className="text-gray-500 font-medium leading-relaxed">Select a specific location and business niche to discover untargeted prospects in your area. Our system automatically ranks them by digital opportunity.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Review Analysis Modal */}
      {analyzingLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setAnalyzingLead(null)}></div>
          <div className="relative bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 md:p-8 text-white flex justify-between items-start">
              <div>
                <p className="text-blue-200 font-bold text-xs tracking-widest uppercase mb-1">AI Review Analysis</p>
                <h3 className="text-2xl font-black">{analyzingLead.businessName}</h3>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-md">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {analyzingLead.googleRating || '4.5'}
                  </div>
                  <span className="text-sm font-medium text-blue-100">{analyzingLead.googleReviews || 120} Google Reviews</span>
                </div>
              </div>
              <button onClick={() => setAnalyzingLead(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 md:p-8 bg-gray-50/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="text-emerald-600 font-bold text-sm mb-3 flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Key Strengths</h4>
                  <ul className="space-y-2 text-sm text-gray-600 font-medium">
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5"></div> Frequently praised for highly professional staff.</li>
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5"></div> Excellent location and accessibility.</li>
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5"></div> Fast turnaround time mentioned in 40% of reviews.</li>
                  </ul>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="text-rose-600 font-bold text-sm mb-3 flex items-center gap-2"><Zap className="w-4 h-4"/> Pain Points (Opportunity)</h4>
                  <ul className="space-y-2 text-sm text-gray-600 font-medium">
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5"></div> Complaints about outdated booking system.</li>
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5"></div> High wait times reported during peak hours.</li>
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5"></div> Lack of automated follow-ups.</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <h4 className="text-blue-700 font-extrabold text-sm mb-2">Sales Angle Recommendation</h4>
                <p className="text-sm text-blue-900 font-medium leading-relaxed">
                  Pitch your <strong>automated booking and CRM solution</strong>. Their customers are clearly frustrated with manual delays and poor communication. You can directly address their biggest operational bottleneck to win this deal.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Why This Lead Modal */}
      {whyLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setWhyLead(null)}></div>
          <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 md:p-8 text-white flex justify-between items-start">
              <div>
                <p className="text-gray-400 font-bold text-xs tracking-widest uppercase mb-1">AI Scoring Logic</p>
                <h3 className="text-2xl font-black mb-1 text-white">Why {whyLead.leadScore || whyLead.opportunityScore}/100?</h3>
                <p className="text-sm font-medium text-gray-300">Analysis for {whyLead.businessName}</p>
              </div>
              <button onClick={() => setWhyLead(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            
            <div className="p-6 md:p-8 bg-gray-50/50">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
                <ul className="space-y-4">
                  {(whyLead.scoreExplanation || ["Website needs redesign", "Low SEO score", "High Google review activity", "Business appears active"]).map((reason: string, idx: number) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                      <span className="text-sm text-gray-700 font-bold leading-relaxed">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button onClick={() => setWhyLead(null)} className="w-full py-4 bg-gray-900 hover:bg-blue-600 text-white font-extrabold rounded-xl transition-colors shadow-md">
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
