import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { USERS } from "@/lib/dummyData";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Import generated avatars (assuming they are available, otherwise use fallback)
import avatar1 from "@assets/generated_images/professional_executive_portrait_man.png";
import avatar2 from "@assets/generated_images/professional_executive_portrait_woman.png";
import avatar3 from "@assets/generated_images/professional_executive_portrait_older_man.png";

const AVATARS = [avatar1, avatar2, avatar3];

export default function MarketplacePage() {
  const [selectedUser, setSelectedUser] = useState<typeof USERS[0] | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectUser = (user: typeof USERS[0]) => {
    setSelectedUser(user);
    setIsOpen(true);
  };

  return (
    <Layout>
       <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="font-serif text-4xl text-primary mb-2">Marketplace</h1>
            <p className="text-muted-foreground text-sm">Curated fractional leadership.</p>
        </div>
        <div className="flex gap-4">
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">Filter</button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">Sort</button>
        </div>
      </header>

      <div className="w-full border-t border-stone">
        {/* Table Header */}
        <div className="grid grid-cols-[80px_2fr_3fr_1fr] gap-4 py-4 border-b border-stone text-xs uppercase tracking-widest text-muted-foreground px-4">
            <div>Profile</div>
            <div>Name</div>
            <div>Specialty</div>
            <div className="text-right">Rate / Mo</div>
        </div>

        {/* List Rows */}
        <div className="divide-y divide-stone">
            {USERS.map((user, index) => (
                <div 
                    key={user.id}
                    onClick={() => handleSelectUser(user)}
                    className="grid grid-cols-[80px_2fr_3fr_1fr] gap-4 py-6 px-4 items-center cursor-pointer hover:bg-surface transition-colors group"
                >
                    <div>
                        <Avatar className="h-12 w-12 rounded-full border border-stone">
                            <AvatarImage src={AVATARS[index % AVATARS.length]} className="grayscale group-hover:grayscale-0 transition-all duration-500" />
                            <AvatarFallback>EX</AvatarFallback>
                        </Avatar>
                    </div>
                    <div>
                        <h3 className="font-serif text-lg text-primary group-hover:text-primary/80 transition-colors">{user.name}</h3>
                        <p className="text-xs text-muted-foreground">{user.role}</p>
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="text-sm text-primary mb-1">{user.headline}</span>
                        <div className="flex gap-2">
                            {user.tags.map(tag => (
                                <span key={tag} className="text-[10px] border border-stone px-2 py-0.5 text-muted-foreground bg-transparent">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="font-serif text-lg text-primary">${user.rate.toLocaleString()}</span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-full md:w-[50%] sm:max-w-[50%] border-l border-stone bg-canvas p-0 overflow-y-auto sm:rounded-none">
            {selectedUser && (
                <div className="h-full flex flex-col">
                    <div className="p-12 flex-1">
                        <div className="flex items-start justify-between mb-8">
                            <div>
                                <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-2">{selectedUser.role}</span>
                                <h2 className="font-serif text-4xl text-primary mb-4">{selectedUser.name}</h2>
                                <p className="text-lg text-muted-foreground font-light">{selectedUser.headline}</p>
                            </div>
                            <Avatar className="h-24 w-24 rounded-sm border border-stone">
                                <AvatarImage src={AVATARS[USERS.indexOf(selectedUser) % AVATARS.length]} className="grayscale" />
                                <AvatarFallback>EX</AvatarFallback>
                            </Avatar>
                        </div>

                        <div className="space-y-12">
                            <section>
                                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Biography</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {selectedUser.bio}
                                </p>
                            </section>

                            <section>
                                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Experience</h3>
                                <ul className="space-y-4">
                                    {selectedUser.experience.map((exp: string, i: number) => (
                                        <li key={i} className="flex items-center gap-3 text-primary">
                                            <div className="w-1 h-1 bg-primary rounded-full" />
                                            {exp}
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section>
                                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Terms</h3>
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Monthly Retainer</span>
                                        <span className="font-serif text-2xl text-primary">${selectedUser.rate.toLocaleString()}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Availability</span>
                                        <span className="font-serif text-2xl text-primary">Immediate</span>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                    
                    <div className="p-8 border-t border-stone bg-surface sticky bottom-0 w-full flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">Viewing Dossier #00{selectedUser.id}</span>
                        <button className="bg-primary text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors">
                            Request Interview
                        </button>
                    </div>
                </div>
            )}
        </SheetContent>
      </Sheet>
    </Layout>
  );
}
