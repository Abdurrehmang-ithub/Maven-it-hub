"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Globe, Users, PhoneCall, Mail, Clock, ShieldCheck, BarChart3 } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: 'Command Centre', href: '/command-centre', icon: LayoutDashboard },
    { name: 'Discover Leads', href: '/', icon: Globe },
    { name: 'Lead Pipeline', href: '/lead-pipeline', icon: Users },
    { name: 'Call Briefs', href: '/call-briefs', icon: PhoneCall },
    { name: 'Email Outreach', href: '/email-outreach', icon: Mail },
    { name: 'Follow-ups', href: '/follow-ups', icon: Clock },
    { name: 'Website Audits', href: '/website-audits', icon: ShieldCheck },
    { name: 'Results & Analytics', href: '/results', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 h-full border-r border-slate-800 print:hidden">
      <div>
        <div className="p-6 border-b border-slate-800 flex items-center justify-center bg-slate-900/50">
            <img src="https://mavenithub.com/brand/maven-logo-transparent.png" alt="Maven IT Hub" className="w-32 h-auto object-contain" />
        </div>
        <div className="px-6 py-2 text-[10px] font-black text-slate-500 uppercase tracking-widest mt-6">
          AI Sales Intelligence
        </div>
        <nav className="mt-2 px-3 space-y-1">
          {links.map((item) => {
            // Slight logic to make /lead/[id] keep Pipeline active
            const isActive = pathname === item.href || (pathname.startsWith('/lead/') && item.href === '/lead-pipeline');
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`w-full flex items-center px-3 py-2.5 text-sm rounded-xl transition-all ${isActive ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white font-medium'}`}
              >
                <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-5 border-t border-slate-800 text-xs text-slate-500 bg-slate-900/50">
          <div className="flex items-center gap-2 mb-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            System ready
          </div>
          <p className="font-bold text-slate-600">Maven IT Hub (Pvt.) Ltd.</p>
      </div>
    </aside>
  );
}
