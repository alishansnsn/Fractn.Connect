import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { USERS } from "@/lib/dummyData";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Filter, ArrowUpDown, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SchedulingModal } from "@/components/SchedulingModal";
import { format } from "date-fns";

// Import generated avatars
import avatar1 from "@assets/generated_images/professional_executive_portrait_man.png";
import avatar2 from "@assets/generated_images/professional_executive_portrait_woman.png";
import avatar3 from "@assets/generated_images/professional_executive_portrait_older_man.png";

const AVATARS = [avatar1, avatar2, avatar3, avatar2, avatar1]; 

export default function MarketplacePage() {
  const [selectedUser, setSelectedUser] = useState<typeof USERS[0] | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isSchedulingOpen, setIsSchedulingOpen] = useState(false);
  const { toast } = useToast();

  const handleSelectUser = (user: typeof USERS[0]) => {
    setSelectedUser(user);
    setIsOpen(true);
  };

  const handleRequestInterview = () => {
    // Instead of just toasting, open the scheduling modal
    setIsSchedulingOpen(true);
  };

  const handleScheduleConfirm = (date: Date, time: string) => {
    setIsSchedulingOpen(false);
    setIsOpen(false);
    toast({
        title: "Interview Confirmed",
        description: `Scheduled with ${selectedUser?.name} on ${format(date, "MMM do")} at ${time}.`,
        duration: 5000,
    });
  };

  const handleFilter = () => {
     toast({
        title: "Filters",
        description: "Filtering functionality would open a panel here.",
    });
  };

  const handleSort = () => {
    toast({
       title: "Sort",
       description: "Sorting functionality would apply here.",
   });
 };

  return (
    <Layout>
       <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="font-serif text-4xl text-primary mb-2">Marketplace</h1>
            <p className="text-muted-foreground text-sm">Curated fractional leadership.</p>
        </div>
        <div className="flex gap-4 items-center">
             <div className="relative mr-4">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                    type="text" 
                    placeholder="Search by role or skill..." 
                    className="bg-transparent border-b border-stone py-2 pl-6 text-sm focus:border-primary outline-none min-w-[200px]" 
                />
            </div>
            <button onClick={handleFilter} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors border border-stone px-4 py-2 hover:bg-surface">
                <Filter className="w-3 h-3" /> Filter
            </button>
            <button onClick={handleSort} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors border border-stone px-4 py-2 hover:bg-surface">
                <ArrowUpDown className="w-3 h-3" /> Sort
            </button>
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
                            <AvatarImage src={AVATARS[(user.id - 1) % AVATARS.length]} className="grayscale group-hover:grayscale-0 transition-all duration-500" />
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
        <SheetContent className="w-full md:w-[50%] sm:max-w-[50%] border-l border-stone bg-canvas p-0 overflow-y-auto sm:rounded-none shadow-[-20px_0_50px_rgba(0,0,0,0.05)]">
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
                                <AvatarImage src={AVATARS[(selectedUser.id - 1) % AVATARS.length]} className="grayscale" />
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
                                <h3 className="font-serif text-xl text-primary mb-4 pb-2 border-b border-stone">Details</h3>
                                <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                                    <div>
                                        <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Location</span>
                                        <span className="text-sm text-primary">{selectedUser.location}</span>
                                    </div>
                                     <div>
                                        <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Education</span>
                                        <span className="text-sm text-primary">{selectedUser.education}</span>
                                    </div>
                                </div>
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
                                        <span className="font-serif text-2xl text-primary">{selectedUser.availability}</span>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                    
                    <div className="p-8 border-t border-stone bg-surface sticky bottom-0 w-full flex justify-between items-center z-10">
                        <span className="text-xs text-muted-foreground">Viewing Dossier #00{selectedUser.id}</span>
                        <button 
                            onClick={handleRequestInterview}
                            className="bg-primary text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors active:scale-[0.98] transform"
                        >
                            Schedule Interview
                        </button>
                    </div>
                </div>
            )}
        </SheetContent>
      </Sheet>

      {/* Scheduling Modal */}
      {selectedUser && (
        <SchedulingModal 
            isOpen={isSchedulingOpen}
            onClose={() => setIsSchedulingOpen(false)}
            onConfirm={handleScheduleConfirm}
            executiveName={selectedUser.name}
        />
      )}
    </Layout>
  );
}
