import { useState } from "react";
import { useLocation } from "wouter";
import generatedImage from "@assets/generated_images/b&w_minimalist_architectural_interior.png";
import { cn } from "@/lib/utils";

export default function AuthPage() {
  const [_, setLocation] = useLocation();
  const [selectedRole, setSelectedRole] = useState<"client" | "talent" | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedRole) {
        // Persist role for the mockup session
        localStorage.setItem("user_role", selectedRole);

        if (selectedRole === "client") {
            setLocation("/dashboard");
        } else {
            // Talent goes to their status report (dashboard)
            setLocation("/dashboard");
        }
    } else {
        // Default
        localStorage.setItem("user_role", "client");
        setLocation("/dashboard");
    }
  };

  return (
    <div className="h-screen w-full flex overflow-hidden bg-canvas">
      {/* Left Side - Image */}
      <div className="w-1/2 h-full relative hidden lg:block">
        <div className="absolute inset-0 bg-black/10 z-10" />
        <img 
          src={generatedImage} 
          alt="Architecture" 
          className="w-full h-full object-cover grayscale contrast-125"
        />
        <div className="absolute bottom-12 left-12 z-20 text-white">
           <h1 className="font-serif text-4xl font-bold mb-2 lowercase">fractn.</h1>
           <p className="text-white/80 font-light tracking-wide text-sm">The new standard for executive leadership.</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-12 animate-in slide-in-from-right-4 duration-700">
        <div className="w-full max-w-md space-y-12">
          <div className="space-y-2">
            <span className="text-xs tracking-widest uppercase text-muted-foreground">Welcome back</span>
            <h2 className="text-3xl font-serif text-primary">Access your account</h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div 
                        onClick={() => setSelectedRole("client")}
                        className={cn(
                            "cursor-pointer p-6 border transition-all duration-300 bg-surface hover:border-primary/50 group",
                            selectedRole === "client" ? "border-primary ring-1 ring-primary" : "border-stone"
                        )}
                    >
                        <span className="block font-serif text-lg mb-1 text-primary group-hover:text-primary">Client</span>
                        <span className="text-xs text-muted-foreground">Looking for leadership</span>
                    </div>
                    <div 
                        onClick={() => setSelectedRole("talent")}
                        className={cn(
                            "cursor-pointer p-6 border transition-all duration-300 bg-surface hover:border-primary/50 group",
                            selectedRole === "talent" ? "border-primary ring-1 ring-primary" : "border-stone"
                        )}
                    >
                        <span className="block font-serif text-lg mb-1 text-primary group-hover:text-primary">Talent</span>
                        <span className="text-xs text-muted-foreground">Offering expertise</span>
                    </div>
                </div>

              <div className="space-y-4">
                <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full bg-transparent border-b border-stone py-3 text-primary placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="relative group">
                  <input 
                    type="password" 
                    placeholder="Password"
                    className="w-full bg-transparent border-b border-stone py-3 text-primary placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
            </div>

            <button 
                type="submit"
                disabled={!selectedRole}
                className="w-full bg-primary text-white py-4 text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enter
            </button>
          </form>

          <div className="pt-8 border-t border-stone text-center">
             <p className="text-xs text-muted-foreground">
                By continuing, you agree to our <span className="underline cursor-pointer hover:text-primary">Terms of Service</span> and <span className="underline cursor-pointer hover:text-primary">Privacy Policy</span>.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
