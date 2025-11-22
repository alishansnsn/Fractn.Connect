import { Layout } from "@/components/layout/Layout";
import { Plus } from "lucide-react";
import { Link } from "wouter";

export default function DashboardPage() {
  return (
    <Layout>
      <header className="mb-12">
        <h1 className="font-serif text-4xl text-primary mb-2">Executive Briefing</h1>
        <p className="text-muted-foreground text-sm">Overview of your leadership assets.</p>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-8 mb-16">
         <div className="p-6 border border-stone bg-transparent">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Active Contracts</h3>
            <span className="font-serif text-5xl text-primary">2</span>
         </div>
         <div className="p-6 border border-stone bg-transparent">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Monthly Spend</h3>
            <span className="font-serif text-5xl text-primary">$14.5k</span>
         </div>
         <div className="p-6 border border-stone bg-transparent">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Pending Actions</h3>
            <span className="font-serif text-5xl text-primary">1</span>
         </div>
      </div>

      <div className="space-y-6">
        <h2 className="font-serif text-2xl text-primary">Recent Activity</h2>
        
        {/* Empty State for "Recent Activity" or just a placeholder content area */}
        <div className="w-full h-[300px] border border-dashed border-stone flex flex-col items-center justify-center gap-6 bg-surface/30">
            <div className="w-16 h-16 rounded-full border border-stone flex items-center justify-center text-muted-foreground">
                <Plus className="w-6 h-6" strokeWidth={1} />
            </div>
            <div className="text-center space-y-2">
                <p className="font-serif text-xl text-primary">Commence Search</p>
                <p className="text-sm text-muted-foreground max-w-xs">Find your next fractional executive to scale your operations.</p>
            </div>
            <Link href="/marketplace">
                <button className="bg-primary text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors">
                    Browse Talent
                </button>
            </Link>
        </div>
      </div>
    </Layout>
  );
}
