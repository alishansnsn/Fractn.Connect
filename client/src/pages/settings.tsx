import { Layout } from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
        title: "Settings saved",
        description: "Your preferences have been updated.",
    });
  };

  return (
    <Layout>
      <div className="max-w-2xl">
        <header className="mb-12">
            <h1 className="font-serif text-4xl text-primary mb-2">Settings</h1>
            <p className="text-muted-foreground text-sm">Manage your account preferences.</p>
        </header>

        <form onSubmit={handleSave} className="space-y-12">
            <section className="space-y-6">
                <h3 className="font-serif text-xl text-primary pb-2 border-b border-stone">Profile</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted-foreground">First Name</label>
                        <input type="text" defaultValue="James" className="w-full bg-transparent border-b border-stone py-2 text-primary focus:border-primary outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted-foreground">Last Name</label>
                        <input type="text" defaultValue="Preston" className="w-full bg-transparent border-b border-stone py-2 text-primary focus:border-primary outline-none" />
                    </div>
                    <div className="col-span-2 space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</label>
                        <input type="email" defaultValue="james.preston@venturecap.com" className="w-full bg-transparent border-b border-stone py-2 text-primary focus:border-primary outline-none" />
                    </div>
                     <div className="col-span-2 space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted-foreground">Company Name</label>
                        <input type="text" defaultValue="Preston Ventures" className="w-full bg-transparent border-b border-stone py-2 text-primary focus:border-primary outline-none" />
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h3 className="font-serif text-xl text-primary pb-2 border-b border-stone">Notifications</h3>
                <div className="space-y-4">
                     <label className="flex items-center justify-between p-4 border border-stone hover:bg-surface transition-colors cursor-pointer">
                        <span className="text-sm text-primary">Email Notifications</span>
                        <input type="checkbox" defaultChecked className="accent-primary h-4 w-4" />
                    </label>
                    <label className="flex items-center justify-between p-4 border border-stone hover:bg-surface transition-colors cursor-pointer">
                        <span className="text-sm text-primary">Contract Updates</span>
                        <input type="checkbox" defaultChecked className="accent-primary h-4 w-4" />
                    </label>
                    <label className="flex items-center justify-between p-4 border border-stone hover:bg-surface transition-colors cursor-pointer">
                        <span className="text-sm text-primary">Marketing Communications</span>
                        <input type="checkbox" className="accent-primary h-4 w-4" />
                    </label>
                </div>
            </section>

            <div className="pt-8">
                <button type="submit" className="bg-primary text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors">
                    Save Changes
                </button>
            </div>
        </form>
      </div>
    </Layout>
  );
}
