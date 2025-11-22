import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  MessageSquare, 
  Settings, 
  FolderOpen,
  LogOut,
  Bell,
  Briefcase,
  Wallet,
  UserCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

export function Sidebar() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [role, setRole] = useState<"client" | "talent">("client");

  useEffect(() => {
    // Read role from localStorage (set by AuthPage)
    const storedRole = localStorage.getItem("user_role") as "client" | "talent";
    if (storedRole) setRole(storedRole);
  }, []);

  const clientNavItems = [
    { label: "Briefing Room", href: "/dashboard", icon: LayoutDashboard },
    { label: "Talent Search", href: "/marketplace", icon: Users },
    { label: "Active Leaders", href: "/contracts", icon: FileText },
    { label: "Financials", href: "/financials", icon: Wallet },
    { label: "Inbox", href: "/messages", icon: MessageSquare, badge: 1 },
    { label: "Documents", href: "/documents", icon: FolderOpen },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  const talentNavItems = [
    { label: "Status Report", href: "/dashboard", icon: LayoutDashboard },
    { label: "Opportunities", href: "/opportunities", icon: Briefcase, badge: 4 },
    { label: "Engagements", href: "/contracts", icon: FileText },
    { label: "The Vault", href: "/financials", icon: Wallet },
    { label: "Inbox", href: "/messages", icon: MessageSquare, badge: 1 },
    { label: "Profile", href: "/profile", icon: UserCircle },
  ];

  const navItems = role === "client" ? clientNavItems : talentNavItems;

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    localStorage.removeItem("user_role");
    setLocation("/");
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-[260px] bg-canvas border-r border-stone flex flex-col z-50">
      <div className="p-8 flex justify-between items-center">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-primary lowercase">fractn.</h1>
        <button className="text-muted-foreground hover:text-primary transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-canvas" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              {/* @ts-ignore */}
              <a className={cn(
                "flex items-center justify-between px-4 py-3 text-sm font-medium transition-all duration-300 relative group rounded-sm",
                isActive ? "text-primary bg-stone/20" : "text-muted-foreground hover:text-primary hover:bg-surface"
              )}>
                <div className="flex items-center gap-3">
                    <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} strokeWidth={1.5} />
                    <span className={cn("transition-all duration-200")}>
                    {item.label}
                    </span>
                </div>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-primary rounded-r-full" />
                )}
                {item.badge && (
                    <span className="w-5 h-5 flex items-center justify-center text-[10px] bg-primary text-white rounded-full font-medium">
                        {item.badge}
                    </span>
                )}
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-stone">
        <div className="flex items-center justify-between gap-3 p-4 rounded-md hover:bg-surface transition-colors cursor-pointer group">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-stone/30 flex items-center justify-center border border-stone">
                    <span className="font-serif text-xs font-bold text-primary">
                        {role === "client" ? "JP" : "AV"}
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-medium text-primary">
                        {role === "client" ? "James Preston" : "Alexander Vane"}
                    </span>
                    <span className="text-[10px] text-muted-foreground capitalize">
                        {role} Account
                    </span>
                </div>
            </div>
            <button onClick={handleLogout} className="text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive transition-all">
                <LogOut className="w-4 h-4" strokeWidth={1.5} />
            </button>
        </div>
      </div>
    </aside>
  );
}
