import { useState } from "react";
import { useLocation } from "wouter";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

export default function OnboardingPage() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [rate, setRate] = useState([5000]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
        title: "Profile Created",
        description: "Your ledger has been updated. Welcome to fractn.",
    });
    
    // Simulate delay for effect
    setTimeout(() => {
        setLocation("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
      <div className="w-full max-w-3xl animate-in fade-in duration-700">
        <div className="mb-16">
            <h1 className="font-serif text-4xl mb-2">The Ledger</h1>
            <p className="text-muted-foreground">Complete your professional profile.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-16">
            <div className="font-serif text-3xl leading-loose text-primary">
                <span>I am </span>
                <input 
                    type="text" 
                    placeholder="Your Name" 
                    required
                    className="bg-transparent border-b border-stone focus:border-primary outline-none min-w-[200px] text-primary placeholder:text-muted-foreground/50 text-center mx-2"
                />
                <span>, a senior executive with </span>
                <input 
                    type="number" 
                    placeholder="10" 
                    required
                    className="bg-transparent border-b border-stone focus:border-primary outline-none w-[80px] text-primary placeholder:text-muted-foreground/50 text-center mx-2"
                />
                <span> years of experience. I specialize in </span>
                 <div className="relative inline-block">
                    <select className="appearance-none bg-transparent border-b border-stone focus:border-primary outline-none text-primary text-center mx-2 pr-8 cursor-pointer">
                        <option>Financial Strategy</option>
                        <option>Technical Leadership</option>
                        <option>Brand Marketing</option>
                        <option>Operations</option>
                    </select>
                </div>
                <span> and am currently based in </span>
                <input 
                    type="text" 
                    placeholder="City, Country" 
                    required
                    className="bg-transparent border-b border-stone focus:border-primary outline-none min-w-[200px] text-primary placeholder:text-muted-foreground/50 text-center mx-2"
                />
                <span>.</span>
            </div>

            <div className="bg-surface border border-stone p-12 space-y-8">
                <div className="flex justify-between items-end border-b border-stone pb-8">
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Monthly Retainer</label>
                        <div className="flex items-baseline gap-1">
                            <span className="font-serif text-4xl text-primary">$</span>
                            <input 
                                type="number" 
                                required
                                className="font-serif text-4xl text-primary bg-transparent outline-none w-[140px]"
                                placeholder="5,000"
                            />
                        </div>
                    </div>
                    <div className="text-right">
                         <span className="text-sm text-muted-foreground">per month</span>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between mb-4">
                         <label className="block text-xs uppercase tracking-widest text-muted-foreground">Hours Included</label>
                         <span className="font-serif text-xl text-primary">{rate} hours</span>
                    </div>
                    <Slider 
                        defaultValue={[20]} 
                        max={160} 
                        step={5}
                        onValueChange={setRate}
                        className="cursor-pointer"
                    />
                </div>
            </div>

            <div className="flex justify-end">
                <button 
                    type="submit"
                    className="bg-primary text-white px-12 py-4 text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors duration-300"
                >
                    Complete Profile
                </button>
            </div>
        </form>
      </div>
    </div>
  );
}
