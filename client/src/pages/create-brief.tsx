import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

const ROLES = [
  { id: "cfo", title: "Fractional CFO", desc: "Financial strategy, fundraising, IPO prep" },
  { id: "cto", title: "Fractional CTO", desc: "Tech stack, engineering culture, scaling" },
  { id: "cmo", title: "Fractional CMO", desc: "Brand, growth, market positioning" },
  { id: "cpo", title: "Fractional CPO", desc: "Product strategy, roadmap, user retention" },
];

const GOALS = [
  "Raise Capital (Series A/B)",
  "Scale Engineering Team",
  "Rebrand / Market Launch",
  "Operational Efficiency",
  "Exit Strategy / M&A",
  "Crisis Management"
];

export default function CreateBriefPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({ role: "", goals: [], budget: "" });
  const [_, setLocation] = useLocation();
  const { toast } = useToast();

  const handleRoleSelect = (roleId: string) => {
    setFormData({ ...formData, role: roleId });
  };

  const handleGoalToggle = (goal: string) => {
    const currentGoals = formData.goals || [];
    const newGoals = currentGoals.includes(goal)
      ? currentGoals.filter((g: string) => g !== goal)
      : [...currentGoals, goal];
    setFormData({ ...formData, goals: newGoals });
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
        // Submit
        toast({
            title: "Brief Created",
            description: "We are matching you with top candidates.",
        });
        setTimeout(() => setLocation("/marketplace"), 1500);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <header className="mb-12 text-center">
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2 block">Step {step} of 3</span>
          <h1 className="font-serif text-4xl text-primary">
            {step === 1 && "Who do you need?"}
            {step === 2 && "What are your objectives?"}
            {step === 3 && "Timeline & Investment"}
          </h1>
        </header>

        {/* Step 1: Role Selection */}
        {step === 1 && (
            <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {ROLES.map((role) => (
                    <div 
                        key={role.id}
                        onClick={() => handleRoleSelect(role.id)}
                        className={cn(
                            "p-8 border cursor-pointer transition-all duration-300 hover:shadow-[-10px_10px_30px_rgba(0,0,0,0.05)]",
                            formData.role === role.id ? "bg-primary border-primary" : "bg-surface border-stone hover:border-primary/50"
                        )}
                    >
                        <h3 className={cn("font-serif text-xl mb-2", formData.role === role.id ? "text-white" : "text-primary")}>{role.title}</h3>
                        <p className={cn("text-sm", formData.role === role.id ? "text-white/80" : "text-muted-foreground")}>{role.desc}</p>
                    </div>
                ))}
            </div>
        )}

        {/* Step 2: Goals */}
        {step === 2 && (
            <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {GOALS.map((goal) => (
                    <div 
                        key={goal}
                        onClick={() => handleGoalToggle(goal)}
                        className={cn(
                            "p-6 border cursor-pointer transition-all flex items-center justify-between",
                            formData.goals.includes(goal) ? "bg-stone/20 border-primary" : "bg-transparent border-stone hover:border-primary/30"
                        )}
                    >
                        <span className="text-primary font-medium">{goal}</span>
                        {formData.goals.includes(goal) && <Check className="w-4 h-4 text-primary" />}
                    </div>
                ))}
            </div>
        )}

        {/* Step 3: Budget */}
        {step === 3 && (
             <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-xl mx-auto">
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">Target Monthly Retainer</label>
                    <input 
                        type="text" 
                        placeholder="$10,000" 
                        className="w-full text-4xl font-serif text-primary bg-transparent border-b border-stone py-4 focus:border-primary outline-none placeholder:text-stone"
                        onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                     <label className="text-xs uppercase tracking-widest text-muted-foreground">Start Date</label>
                     <div className="grid grid-cols-3 gap-4">
                        {["ASAP", "1 Month", "Q1 2025"].map((opt) => (
                             <button 
                                key={opt}
                                className="py-3 border border-stone hover:border-primary text-primary hover:bg-surface transition-colors"
                             >
                                {opt}
                             </button>
                        ))}
                     </div>
                </div>
             </div>
        )}

        <div className="mt-12 flex justify-between items-center border-t border-stone pt-8">
            <button 
                onClick={handleBack}
                disabled={step === 1}
                className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2 disabled:opacity-0 transition-opacity"
            >
                <ArrowLeft className="w-4 h-4" /> Back
            </button>
            
            <button 
                onClick={handleNext}
                className="bg-primary text-white px-10 py-4 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
                {step === 3 ? "Create Brief" : "Next Step"} <ArrowRight className="w-4 h-4" />
            </button>
        </div>
      </div>
    </Layout>
  );
}
