import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, FileText, LogOut } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { label: "Briefing Room", href: "/dashboard", icon: LayoutDashboard },
    { label: "Marketplace", href: "/marketplace", icon: Users },
    { label: "Active Leaders", href: "/contracts", icon: FileText },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-[260px] bg-canvas border-r border-stone flex flex-col z-50">
      <div className="p-8">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-primary lowercase">fractn.</h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors relative group",
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
              )}>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
                <span className={cn("transition-all duration-200", isActive ? "translate-x-1" : "group-hover:translate-x-1")}>
                  {item.label}
                </span>
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="p-8 border-t border-stone">
        <div className="flex items-center gap-3 text-muted-foreground hover:text-primary cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-sm bg-stone/20 flex items-center justify-center">
             <span className="font-serif text-xs font-bold">JP</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-primary">James Preston</span>
            <span className="text-[10px] text-muted-foreground">Client Account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
