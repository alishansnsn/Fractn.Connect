import { Layout } from "@/components/layout/Layout";
import { CONTRACTS } from "@/lib/dummyData";
import { FileText } from "lucide-react";

export default function ContractsPage() {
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
            <div>Start Date</div>
            <div>Status</div>
            <div className="text-right">Documents</div>
        </div>

        <div className="divide-y divide-stone">
            {CONTRACTS.map((contract) => (
                <div key={contract.id} className="grid grid-cols-[2fr_2fr_1fr_1fr_2fr] gap-4 py-6 px-4 items-center hover:bg-surface transition-colors">
                    <div>
                        <span className="font-serif text-lg text-primary">{contract.talentName}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                        {contract.role}
                    </div>
                    <div className="text-sm text-primary font-mono text-xs">
                        {contract.startDate}
                    </div>
                    <div>
                        <span className={`text-sm font-medium ${contract.status === 'Active' ? 'text-primary' : 'text-muted-foreground'}`}>
                            {contract.status}
                        </span>
                    </div>
                    <div className="flex justify-end gap-4">
                        {contract.documents.map((doc, i) => (
                            <div key={i} className="flex items-center gap-2 text-muted-foreground hover:text-primary cursor-pointer transition-colors group">
                                <FileText className="w-4 h-4" strokeWidth={1.5} />
                                <span className="text-xs border-b border-transparent group-hover:border-primary">{doc.split('_')[0]}</span>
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
