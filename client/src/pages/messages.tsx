import { Layout } from "@/components/layout/Layout";
import { MESSAGES } from "@/lib/dummyData";
import { Search, PenSquare, MoreHorizontal, Paperclip, Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Re-using generated images for avatars
import avatar1 from "@assets/generated_images/professional_executive_portrait_man.png";
import avatar2 from "@assets/generated_images/professional_executive_portrait_woman.png";
import avatar3 from "@assets/generated_images/professional_executive_portrait_older_man.png";

const AVATARS = [avatar1, avatar2, avatar3];

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState(MESSAGES[0]);
  const [replyText, setReplyText] = useState("");
  const { toast } = useToast();

  const handleSend = () => {
    if (!replyText.trim()) return;
    toast({
        title: "Message sent",
        description: `Reply sent to ${selectedMessage.sender}`,
    });
    setReplyText("");
  };

  return (
    <Layout>
      <header className="mb-8 flex justify-between items-center">
        <div>
            <h1 className="font-serif text-3xl text-primary mb-1">Inbox</h1>
            <p className="text-muted-foreground text-xs">Secure communications.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors">
            <PenSquare className="w-4 h-4" />
            Compose
        </button>
      </header>

      <div className="flex h-[600px] border border-stone bg-surface/30">
        {/* Message List */}
        <div className="w-1/3 border-r border-stone flex flex-col">
            <div className="p-4 border-b border-stone">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input 
                        type="text" 
                        placeholder="Search messages..." 
                        className="w-full bg-canvas border border-stone pl-9 pr-4 py-2 text-sm focus:border-primary focus:outline-none transition-colors"
                    />
                </div>
            </div>
            <div className="overflow-y-auto flex-1">
                {MESSAGES.map((msg) => (
                    <div 
                        key={msg.id} 
                        onClick={() => setSelectedMessage(msg)}
                        className={cn(
                            "p-4 border-b border-stone cursor-pointer hover:bg-surface transition-colors",
                            selectedMessage.id === msg.id ? "bg-surface border-l-4 border-l-primary" : "bg-transparent border-l-4 border-l-transparent"
                        )}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                {msg.unread && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                                <span className={cn("text-sm font-medium", msg.unread ? "text-primary" : "text-foreground")}>{msg.sender}</span>
                            </div>
                            <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">{msg.content}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Message Detail */}
        <div className="flex-1 flex flex-col bg-canvas">
            <div className="p-6 border-b border-stone flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border border-stone">
                        <AvatarImage src={AVATARS[selectedMessage.avatarId % AVATARS.length]} />
                        <AvatarFallback>EX</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="text-sm font-serif font-bold text-primary">{selectedMessage.sender}</h3>
                        <p className="text-xs text-muted-foreground">{selectedMessage.role}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 hover:bg-surface text-muted-foreground hover:text-primary transition-colors">
                        <Paperclip className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-surface text-muted-foreground hover:text-primary transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 p-8 overflow-y-auto">
                <div className="flex gap-4 mb-6">
                     <Avatar className="h-8 w-8 border border-stone mt-1">
                        <AvatarImage src={AVATARS[selectedMessage.avatarId % AVATARS.length]} />
                        <AvatarFallback>EX</AvatarFallback>
                    </Avatar>
                    <div className="max-w-[80%]">
                        <div className="bg-surface border border-stone p-4 rounded-sm rounded-tl-none">
                            <p className="text-sm text-primary leading-relaxed">{selectedMessage.content}</p>
                        </div>
                        <span className="text-[10px] text-muted-foreground mt-2 block">{selectedMessage.time}</span>
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-stone bg-surface/50">
                <div className="flex gap-4">
                    <textarea 
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply..." 
                        className="flex-1 bg-canvas border border-stone p-3 text-sm focus:border-primary focus:outline-none min-h-[80px] resize-none"
                    />
                    <button 
                        onClick={handleSend}
                        className="self-end bg-primary text-white p-3 hover:bg-primary/90 transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </Layout>
  );
}
