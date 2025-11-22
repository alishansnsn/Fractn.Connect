import { Layout } from "@/components/layout/Layout";
import { Folder, FileText, Download, Search, MoreHorizontal, Shield, PieChart, FileCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { cn } from "@/lib/utils";

const FOLDERS = [
  { id: 1, name: "Legal & Compliance", icon: Shield, count: 4 },
  { id: 2, name: "Financial Reports", icon: PieChart, count: 12 },
  { id: 3, name: "Contract Agreements", icon: FileCheck, count: 3 },
];

const FILES = [
  { id: 1, name: "MSA_Alexander_Vane.pdf", type: "PDF", size: "2.4 MB", date: "Oct 1, 2024", folderId: 3 },
  { id: 2, name: "NDA_Standard_Template.pdf", type: "PDF", size: "1.1 MB", date: "Sep 28, 2024", folderId: 1 },
  { id: 3, name: "Q3_Financial_Projections_v2.xlsx", type: "XLSX", size: "4.8 MB", date: "Oct 15, 2024", folderId: 2 },
  { id: 4, name: "Board_Deck_Q3_2024.pdf", type: "PDF", size: "12.5 MB", date: "Oct 20, 2024", folderId: 2 },
  { id: 5, name: "IP_Assignment_Agreement.pdf", type: "PDF", size: "1.8 MB", date: "Oct 2, 2024", folderId: 1 },
];

export default function DocumentsPage() {
  const { toast } = useToast();
  const [selectedFolder, setSelectedFolder] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleDownload = (fileName: string) => {
    toast({
      title: "Download Started",
      description: `${fileName} is being downloaded securely.`,
    });
  };

  const filteredFiles = FILES.filter(file => {
    const matchesFolder = selectedFolder ? file.folderId === selectedFolder : true;
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  return (
    <Layout>
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="font-serif text-4xl text-primary mb-2">Data Room</h1>
          <p className="text-muted-foreground text-sm">Secure document repository and audit logs.</p>
        </div>
        <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
             <input 
                type="text" 
                placeholder="Search documents..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-b border-stone py-2 pl-9 pr-4 text-sm focus:border-primary outline-none min-w-[250px]" 
             />
        </div>
      </header>

      {/* Folders Grid */}
      <div className="grid grid-cols-3 gap-6 mb-12">
        {FOLDERS.map((folder) => (
            <div 
                key={folder.id}
                onClick={() => setSelectedFolder(selectedFolder === folder.id ? null : folder.id)}
                className={cn(
                    "p-6 border cursor-pointer transition-all duration-300 group",
                    selectedFolder === folder.id ? "bg-primary border-primary" : "bg-surface border-stone hover:border-primary/50"
                )}
            >
                <div className="flex justify-between items-start mb-4">
                    <folder.icon className={cn("w-6 h-6", selectedFolder === folder.id ? "text-white" : "text-primary")} strokeWidth={1.5} />
                    <MoreHorizontal className={cn("w-4 h-4", selectedFolder === folder.id ? "text-white/50" : "text-muted-foreground")} />
                </div>
                <h3 className={cn("font-serif text-lg mb-1", selectedFolder === folder.id ? "text-white" : "text-primary")}>{folder.name}</h3>
                <p className={cn("text-xs", selectedFolder === folder.id ? "text-white/80" : "text-muted-foreground")}>{folder.count} documents</p>
            </div>
        ))}
      </div>

      {/* Files List */}
      <div className="w-full bg-canvas border border-stone rounded-sm">
         <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 py-4 border-b border-stone text-xs uppercase tracking-widest text-muted-foreground px-6 bg-surface/30">
            <div>Name</div>
            <div>Date Added</div>
            <div>Size</div>
            <div className="text-right">Action</div>
        </div>

        <div className="divide-y divide-stone">
            {filteredFiles.length > 0 ? (
                filteredFiles.map((file) => (
                    <div key={file.id} className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 py-4 px-6 items-center hover:bg-surface transition-colors group">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-stone/20 rounded-sm text-primary">
                                <FileText className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-primary">{file.name}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">{file.date}</div>
                        <div className="text-xs text-muted-foreground font-mono">{file.size}</div>
                        <div className="flex justify-end">
                            <button 
                                onClick={() => handleDownload(file.name)}
                                className="text-muted-foreground hover:text-primary transition-colors p-2"
                            >
                                <Download className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))
            ) : (
                <div className="p-12 text-center text-muted-foreground text-sm">
                    No documents found in this folder.
                </div>
            )}
        </div>
      </div>
    </Layout>
  );
}
