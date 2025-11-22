import { Layout } from "@/components/layout/Layout";
import { Plus, ArrowUpRight, ArrowRight, CheckCircle2, Clock, Briefcase, Wallet, FileText, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { RECENT_ACTIVITY, MANDATES, PROPOSALS } from "@/lib/dummyData";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [role, setRole] = useState<"client" | "talent">("client");

  useEffect(() => {
    const storedRole = localStorage.getItem("user_role") as "client" | "talent";
    if (storedRole) setRole(storedRole);
  }, []);

  // Client Dashboard View
  const ClientDashboard = () => (
    <>
      <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="font-serif text-4xl text-primary mb-2">The Briefing Room</h1>
            <p className="text-muted-foreground text-sm">Overview of your leadership assets.</p>
        </div>
        <span className="text-xs text-muted-foreground font-mono border border-stone px-3 py-1">
            Q4 FY24
        </span>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-8 mb-16">
         <div className="p-6 border border-stone bg-transparent hover:bg-surface transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Active Contracts</h3>
                <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-primary transition-colors" />
            </div>
            <span className="font-serif text-5xl text-primary">2</span>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="text-green-700">+1 this month</span>
            </div>
         </div>
         <div className="p-6 border border-stone bg-transparent hover:bg-surface transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Monthly Spend</h3>
                <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-primary transition-colors" />
            </div>
            <span className="font-serif text-5xl text-primary">$19k</span>
             <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="text-stone">Within budget</span>
            </div>
         </div>
         <div className="p-6 border border-stone bg-transparent hover:bg-surface transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Pending Actions</h3>
                <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-primary transition-colors" />
            </div>
            <span className="font-serif text-5xl text-primary">1</span>
             <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="text-amber-700">Requires attention</span>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-[2fr_1fr] gap-12">
        <div className="space-y-6">
            <h2 className="font-serif text-2xl text-primary flex items-center gap-3">
                Inbound Proposals
                <span className="text-xs font-sans font-normal text-muted-foreground border border-stone px-2 py-0.5">Queue</span>
            </h2>
            
            <div className="border-t border-stone divide-y divide-stone">
                {PROPOSALS.map((proposal) => (
                    <div key={proposal.id} className="py-6 flex items-center justify-between group hover:bg-surface/50 transition-colors px-2 -mx-2">
                        <div>
                             <div className="flex items-center gap-3 mb-1">
                                <span className="font-serif text-lg text-primary">{proposal.talentName}</span>
                                <span className="text-xs border border-stone px-2 py-0.5 rounded-sm text-muted-foreground">
                                    ${proposal.rate.toLocaleString()} / mo
                                </span>
                             </div>
                             <span className="text-sm text-muted-foreground">Applied for: {proposal.mandateTitle}</span>
                        </div>
                        <div className="flex items-center gap-4">
                             <span className="text-xs text-primary font-medium bg-primary/5 px-2 py-1 rounded-sm">
                                {proposal.status}
                             </span>
                             <button className="text-xs uppercase tracking-widest text-primary border-b border-primary pb-0.5 hover:opacity-70">
                                Review
                             </button>
                        </div>
                    </div>
                ))}
            </div>

             <div className="pt-4">
                <Link href="/marketplace">
                    {/* @ts-ignore */}
                    <a className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity">
                        View All Activity <ArrowRight className="w-3 h-3" />
                    </a>
                </Link>
            </div>
        </div>

        <div className="border border-stone p-8 bg-surface/30">
            <h3 className="font-serif text-xl text-primary mb-6">Quick Actions</h3>
            <div className="space-y-4">
                <Link href="/create-brief">
                    <button className="w-full flex items-center justify-between p-4 bg-canvas border border-stone hover:border-primary transition-all group text-left">
                        <span className="text-sm font-medium text-primary">Create Brief</span>
                        <Plus className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                </Link>
                <Link href="/contracts">
                    <button className="w-full flex items-center justify-between p-4 bg-canvas border border-stone hover:border-primary transition-all group text-left">
                        <span className="text-sm font-medium text-primary">Review Contracts</span>
                        <FileText className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                </Link>
                <Link href="/messages">
                    <button className="w-full flex items-center justify-between p-4 bg-canvas border border-stone hover:border-primary transition-all group text-left">
                        <span className="text-sm font-medium text-primary">Contact Support</span>
                        <MessageSquare className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                </Link>
            </div>
        </div>
      </div>
    </>
  );

  // Talent Dashboard View
  const TalentDashboard = () => (
    <>
      <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="font-serif text-4xl text-primary mb-2">Status Report</h1>
            <p className="text-muted-foreground text-sm">Your portfolio performance and deal flow.</p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8 mb-16">
         <div className="p-6 border border-stone bg-transparent hover:bg-surface transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">New Mandates</h3>
                <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-primary transition-colors" />
            </div>
            <span className="font-serif text-5xl text-primary">{MANDATES.filter(m => m.status === 'Open').length}</span>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="text-green-700">Matches your profile</span>
            </div>
         </div>
         <div className="p-6 border border-stone bg-transparent hover:bg-surface transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Active Proposals</h3>
                <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-primary transition-colors" />
            </div>
            <span className="font-serif text-5xl text-primary">1</span>
             <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="text-primary">TechFlow Inc: Under Review</span>
            </div>
         </div>
         <div className="p-6 border border-stone bg-transparent hover:bg-surface transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Projected Revenue</h3>
                <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-primary transition-colors" />
            </div>
            <span className="font-serif text-5xl text-primary">$8.5k</span>
             <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="text-stone">Next payout: Nov 1st</span>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-[2fr_1fr] gap-12">
        <div className="space-y-6">
            <h2 className="font-serif text-2xl text-primary flex items-center gap-3">
                Market Pulse
                <span className="text-xs font-sans font-normal text-muted-foreground border border-stone px-2 py-0.5">Live Feed</span>
            </h2>
            
            <div className="border-t border-stone divide-y divide-stone">
                {MANDATES.slice(0, 3).map((mandate) => (
                    <div key={mandate.id} className="py-6 flex items-center justify-between group hover:bg-surface/50 transition-colors px-2 -mx-2">
                        <div>
                             <div className="flex items-center gap-3 mb-1">
                                <span className="font-serif text-lg text-primary">{mandate.title}</span>
                                {mandate.status === "Open" && (
                                    <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded-sm">New</span>
                                )}
                             </div>
                             <span className="text-sm text-muted-foreground">{mandate.company} • {mandate.budget}</span>
                        </div>
                        <Link href="/opportunities">
                             <button className="text-xs uppercase tracking-widest text-primary border-b border-primary pb-0.5 hover:opacity-70">
                                View
                             </button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>

        <div className="border border-stone p-8 bg-surface/30">
            <h3 className="font-serif text-xl text-primary mb-6">Portfolio Actions</h3>
            <div className="space-y-4">
                <Link href="/opportunities">
                    <button className="w-full flex items-center justify-between p-4 bg-canvas border border-stone hover:border-primary transition-all group text-left">
                        <span className="text-sm font-medium text-primary">Find Opportunities</span>
                        <Briefcase className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                </Link>
                <Link href="/financials">
                    <button className="w-full flex items-center justify-between p-4 bg-canvas border border-stone hover:border-primary transition-all group text-left">
                        <span className="text-sm font-medium text-primary">View The Vault</span>
                        <Wallet className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                </Link>
                <Link href="/profile">
                    <button className="w-full flex items-center justify-between p-4 bg-canvas border border-stone hover:border-primary transition-all group text-left">
                        <span className="text-sm font-medium text-primary">Update Dossier</span>
                        <FileText className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                </Link>
            </div>
        </div>
      </div>
    </>
  );

  return (
    <Layout>
      {role === "client" ? <ClientDashboard /> : <TalentDashboard />}
    </Layout>
  );
}
