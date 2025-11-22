import { Layout } from "@/components/layout/Layout";
import { CONTRACTS } from "@/lib/dummyData";
import { FileText, CheckCircle2, Clock, Download, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContractsPage() {
  const { toast } = useToast();

  const handleDocumentClick = (docName: string) => {
    toast({
        title: "Downloading Document",
        description: `${docName} has been queued for download.`,
    });
  };

  return (
    <Layout>
      <header className="mb-12">
        <h1 className="font-serif text-4xl text-primary mb-2">Active Leaders</h1>
        <p className="text-muted-foreground text-sm">Manage your fractional engagements.</p>
      </header>

      <div className="w-full">
         <div className="grid grid-cols-[2fr_2fr_1fr_1fr_2fr] gap-4 py-4 border-b border-stone text-xs uppercase tracking-widest text-muted-foreground px-4">
            <div>Executive</div>
            <div>Role</div>
            <div>Term</div>
            <div>Status</div>
            <div className="text-right">Documents</div>
        </div>

        <div className="divide-y divide-stone">
            {CONTRACTS.map((contract) => (
                <div key={contract.id} className="grid grid-cols-[2fr_2fr_1fr_1fr_2fr] gap-4 py-6 px-4 items-center hover:bg-surface transition-colors group">
                    <div>
                        <span className="font-serif text-lg text-primary block mb-1">{contract.talentName}</span>
                        <div className="w-full bg-stone/30 h-1 rounded-full max-w-[100px]">
                            <div className="bg-primary h-full rounded-full" style={{ width: `${contract.progress}%` }} />
                        </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                        {contract.role}
                    </div>
                    <div className="text-sm text-primary font-mono text-xs">
                        {contract.startDate} — {contract.endDate.split(' ')[1]} {contract.endDate.split(' ')[2]}
                    </div>
                    <div>
                        <span className={`inline-flex items-center gap-2 text-sm font-medium ${contract.status === 'Active' ? 'text-primary' : 'text-muted-foreground'}`}>
                            {contract.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                            {contract.status}
                        </span>
                    </div>
                    <div className="flex justify-end gap-3">
                        {contract.documents.map((doc, i) => (
                            <div 
                                key={i} 
                                onClick={() => handleDocumentClick(doc)}
                                className="flex items-center gap-2 text-muted-foreground hover:text-primary cursor-pointer transition-colors p-2 hover:bg-canvas border border-transparent hover:border-stone rounded-sm"
                                title={doc}
                            >
                                <FileText className="w-4 h-4" strokeWidth={1.5} />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </Layout>
  );
}
