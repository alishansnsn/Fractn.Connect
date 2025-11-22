import { Layout } from "@/components/layout/Layout";
import { FINANCIALS } from "@/lib/dummyData";
import { Download, Lock, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function FinancialsPage() {
  const [role, setRole] = useState<"client" | "talent">("client");

  useEffect(() => {
    const storedRole = localStorage.getItem("user_role") as "client" | "talent";
    if (storedRole) setRole(storedRole);
  }, []);

  return (
    <Layout>
      <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="font-serif text-4xl text-primary mb-2">
                {role === "client" ? "Financials" : "The Vault"}
            </h1>
            <p className="text-muted-foreground text-sm">
                {role === "client" ? "Track invoices and escrow releases." : "Earnings, payouts, and tax documents."}
            </p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-8 mb-12">
        {role === "client" ? (
            <>
                <div className="p-8 border border-stone bg-surface/30">
                    <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                        <Lock className="w-4 h-4" />
                        <span className="text-xs uppercase tracking-widest">Held in Escrow</span>
                    </div>
                    <span className="font-serif text-5xl text-primary">${FINANCIALS.client.escrowBalance.toLocaleString()}</span>
                    <div className="mt-6">
                        <button className="w-full py-3 border border-stone text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
                            Release Funds
                        </button>
                    </div>
                </div>
                <div className="p-8 border border-stone bg-transparent">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Total Spent (YTD)</span>
                    <span className="font-serif text-5xl text-primary">${FINANCIALS.client.totalSpent.toLocaleString()}</span>
                </div>
                <div className="p-8 border border-stone bg-transparent">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Active Retainers</span>
                    <span className="font-serif text-5xl text-primary">2</span>
                </div>
            </>
        ) : (
            <>
                <div className="p-8 border border-stone bg-surface/30">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Projected Revenue (Q4)</span>
                    <span className="font-serif text-5xl text-primary">${FINANCIALS.talent.projectedRevenue.toLocaleString()}</span>
                </div>
                <div className="p-8 border border-stone bg-transparent">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Pending Payout</span>
                    <span className="font-serif text-5xl text-primary">${FINANCIALS.talent.pendingPayout.toLocaleString()}</span>
                    <div className="mt-2 text-xs text-muted-foreground flex items-center gap-2">
                        <Clock className="w-3 h-3" /> Releasing Nov 1st
                    </div>
                </div>
                <div className="p-8 border border-stone bg-transparent">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Total Earned</span>
                    <span className="font-serif text-5xl text-primary">${FINANCIALS.talent.totalEarned.toLocaleString()}</span>
                </div>
            </>
        )}
      </div>

      {/* Transaction History */}
      <div className="w-full border border-stone">
        <div className="p-6 border-b border-stone bg-surface/30">
            <h3 className="font-serif text-xl text-primary">
                {role === "client" ? "Invoice History" : "Payout Statements"}
            </h3>
        </div>
        
        <div className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] gap-4 py-4 border-b border-stone text-xs uppercase tracking-widest text-muted-foreground px-6">
            <div>ID</div>
            <div>{role === "client" ? "Recipient" : "Client"}</div>
            <div>Date</div>
            <div>Amount</div>
            <div className="text-right">Status</div>
        </div>

        <div className="divide-y divide-stone">
            {(role === "client" ? FINANCIALS.client.invoices : FINANCIALS.talent.payouts).map((item: any) => (
                <div key={item.id} className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] gap-4 py-6 px-6 items-center hover:bg-surface transition-colors group">
                    <div className="font-mono text-xs text-muted-foreground">{item.id}</div>
                    <div className="font-serif text-lg text-primary">{item.recipient || item.client}</div>
                    <div className="text-sm text-muted-foreground">{item.date}</div>
                    <div className="text-sm text-primary font-medium">${item.amount.toLocaleString()}</div>
                    <div className="flex justify-end items-center gap-4">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-primary bg-primary/5 px-2 py-1 rounded-sm">
                            <CheckCircle2 className="w-3 h-3" /> {item.status}
                        </span>
                        <button className="text-muted-foreground hover:text-primary transition-colors">
                            <Download className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </Layout>
  );
}
