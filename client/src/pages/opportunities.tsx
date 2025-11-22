import { Layout } from "@/components/layout/Layout";
import { MANDATES } from "@/lib/dummyData";
import { ArrowUpRight, Building2, MapPin, Wallet, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function OpportunitiesPage() {
  const { toast } = useToast();

  const handleSubmitCandidacy = (mandateTitle: string) => {
    toast({
      title: "Candidacy Submitted",
      description: `Your proposal for ${mandateTitle} has been sent to the client.`,
    });
  };

  return (
    <Layout>
      <header className="mb-12">
        <h1 className="font-serif text-4xl text-primary mb-2">The Deal Board</h1>
        <p className="text-muted-foreground text-sm">Curated mandates matching your expertise.</p>
      </header>

      <div className="grid gap-6">
        {MANDATES.map((mandate) => (
            <div key={mandate.id} className="border border-stone p-8 hover:bg-surface transition-all duration-300 group">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="font-serif text-2xl text-primary">{mandate.title}</h2>
                            {mandate.status === "Open" && (
                                <span className="text-[10px] uppercase tracking-widest bg-green-100 text-green-800 px-2 py-0.5 rounded-sm border border-green-200">
                                    Active Mandate
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1"><Building2 className="w-3 h-3" /> {mandate.company}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Remote / Hybrid</span>
                            <span className="text-xs border border-stone px-2 py-0.5">{mandate.industry}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="font-serif text-xl text-primary block">{mandate.budget}</span>
                        <span className="text-xs text-muted-foreground">{mandate.commitment}</span>
                    </div>
                </div>

                <p className="text-primary/80 leading-relaxed mb-8 max-w-3xl">
                    {mandate.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-stone">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Posted {mandate.posted}
                    </span>
                    <button 
                        onClick={() => handleSubmitCandidacy(mandate.title)}
                        className="bg-primary text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors flex items-center gap-2"
                    >
                        Submit Candidacy <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        ))}
      </div>
    </Layout>
  );
}
