import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-canvas text-foreground font-sans selection:bg-primary/10">
      <Sidebar />
      <main className="pl-[260px]">
        <div className="max-w-7xl mx-auto px-12 py-16 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
