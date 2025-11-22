import { Layout } from "@/components/layout/Layout";
import { USERS } from "@/lib/dummyData";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import avatar1 from "@assets/generated_images/professional_executive_portrait_man.png";

export default function ProfilePage() {
  // Simulating the current user as Alexander Vane
  const user = USERS[0]; 
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    toast({
        title: "Dossier Updated",
        description: "Your changes have been saved to the ledger.",
    });
  };

  return (
    <Layout>
      <header className="mb-12 flex justify-between items-center">
        <div>
            <h1 className="font-serif text-4xl text-primary mb-2">My Dossier</h1>
            <p className="text-muted-foreground text-sm">Manage your public executive profile.</p>
        </div>
        <div className="flex gap-4">
            <button className="px-6 py-3 border border-stone text-xs uppercase tracking-widest hover:bg-surface transition-colors">
                View Public Link
            </button>
            {isEditing ? (
                <button onClick={handleSave} className="px-6 py-3 bg-primary text-white text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors">
                    Save Changes
                </button>
            ) : (
                <button onClick={() => setIsEditing(true)} className="px-6 py-3 bg-primary text-white text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors">
                    Edit Dossier
                </button>
            )}
        </div>
      </header>

      <div className="grid grid-cols-[1fr_2fr] gap-12">
        {/* Left Column: Identity */}
        <div className="space-y-8">
            <div className="border border-stone p-8 bg-surface/30 text-center">
                <Avatar className="h-32 w-32 rounded-full border border-stone mx-auto mb-6">
                    <AvatarImage src={avatar1} className="grayscale" />
                    <AvatarFallback>EX</AvatarFallback>
                </Avatar>
                <h2 className="font-serif text-2xl text-primary mb-2">{user.name}</h2>
                <p className="text-sm text-muted-foreground mb-6">{user.role}</p>
                
                <div className="space-y-4 text-left">
                    <div>
                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">Headline</label>
                        {isEditing ? (
                            <input type="text" defaultValue={user.headline} className="w-full bg-canvas border-b border-stone py-1 text-sm focus:border-primary outline-none" />
                        ) : (
                            <p className="text-sm text-primary">{user.headline}</p>
                        )}
                    </div>
                    <div>
                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">Location</label>
                         {isEditing ? (
                            <input type="text" defaultValue={user.location} className="w-full bg-canvas border-b border-stone py-1 text-sm focus:border-primary outline-none" />
                        ) : (
                            <p className="text-sm text-primary">{user.location}</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="border border-stone p-8">
                <h3 className="font-serif text-lg text-primary mb-4">Rate Card</h3>
                <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs text-muted-foreground">Monthly Retainer</span>
                    {isEditing ? (
                        <div className="flex items-baseline gap-1">
                            <span className="text-sm">$</span>
                            <input type="number" defaultValue={user.rate} className="w-20 bg-transparent border-b border-stone text-right font-serif text-xl outline-none" />
                        </div>
                    ) : (
                        <span className="font-serif text-xl text-primary">${user.rate.toLocaleString()}</span>
                    )}
                </div>
                <p className="text-[10px] text-muted-foreground text-right">Includes 20 hours / month</p>
            </div>
        </div>

        {/* Right Column: Details */}
        <div className="space-y-12">
            <section>
                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Professional Bio</h3>
                 {isEditing ? (
                    <textarea defaultValue={user.bio} className="w-full h-32 bg-transparent border border-stone p-4 text-sm leading-relaxed focus:border-primary outline-none resize-none" />
                ) : (
                    <p className="text-primary/80 leading-relaxed">{user.bio}</p>
                )}
            </section>

            <section>
                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Experience</h3>
                <div className="space-y-4">
                    {user.experience.map((exp, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            {isEditing ? (
                                <input type="text" defaultValue={exp} className="flex-1 bg-transparent border-b border-stone py-1 text-sm focus:border-primary outline-none" />
                            ) : (
                                <span className="text-primary">{exp}</span>
                            )}
                        </div>
                    ))}
                    {isEditing && (
                        <button className="text-xs text-muted-foreground hover:text-primary mt-2">+ Add Experience</button>
                    )}
                </div>
            </section>

            <section>
                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Specialty Tags</h3>
                <div className="flex flex-wrap gap-2">
                    {user.tags.map((tag, i) => (
                        <span key={i} className="text-xs border border-stone px-3 py-1 text-muted-foreground">
                            {tag}
                        </span>
                    ))}
                </div>
            </section>
        </div>
      </div>
    </Layout>
  );
}
