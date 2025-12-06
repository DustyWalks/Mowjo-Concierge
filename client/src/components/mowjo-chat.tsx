import { useState, useRef, useEffect } from "react";
import { Send, Paperclip, Mic, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import avatarImage from "@assets/generated_images/friendly_ai_concierge_avatar_for_lawn_and_snow_service.png";
import { ADDONS } from "@/lib/data";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  attachments?: any[];
}

export function MowjoChat() {
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Good morning, Sarah! It looks like we're expecting about 5cm of snow in Edmonton tonight. I've already scheduled your crew for tomorrow morning at 9:00 AM. Would you like me to add the back deck clearing for this visit?",
      timestamp: new Date()
    }
  ]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response logic
    setTimeout(() => {
      let responseContent = "I've updated your preferences.";
      const lowerInput = userMsg.content.toLowerCase();

      if (lowerInput.includes("deck") || lowerInput.includes("yes")) {
        responseContent = "Done. I've added the Back Deck Clearing add-on to your subscription. Your crew will clear the patio area as well. Anything else I can help with?";
      } else if (lowerInput.includes("price") || lowerInput.includes("cost")) {
        responseContent = "Your current subscription is $188/month. Ice Melt is active (+$45/mo). Adding the deck clearing would be an additional $55/mo for the winter season.";
      } else if (lowerInput.includes("thank")) {
        responseContent = "You're very welcome! Stay warm inside. I'll let you know once the crew has finished tomorrow.";
      } else {
        responseContent = "I've noted that request. I'll make sure the team is aware before they arrive.";
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-2xl border border-white/20 shadow-sm overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center gap-3 bg-white/40 dark:bg-black/40">
        <div className="relative">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img src={avatarImage} alt="Mowjo" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Mowjo</h3>
          <p className="text-xs text-muted-foreground">Maintenance Concierge • Active Now</p>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                {msg.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1">
                    <img src={avatarImage} alt="Mowjo" className="w-full h-full object-cover" />
                  </div>
                )}
                
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-sm" 
                    : "bg-white dark:bg-gray-800 text-foreground rounded-tl-sm border border-gray-100 dark:border-gray-700"
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
             <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="flex justify-start"
           >
             <div className="flex gap-3 max-w-[80%]">
               <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1">
                 <img src={avatarImage} alt="Mowjo" className="w-full h-full object-cover" />
               </div>
               <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-sm border border-gray-100 dark:border-gray-700 shadow-sm">
                 <div className="flex gap-1">
                   <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                   <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                   <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                 </div>
               </div>
             </div>
           </motion.div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-white/40 dark:bg-black/40 border-t border-gray-100 dark:border-white/5">
        <div className="flex items-center gap-2 bg-white dark:bg-gray-900 p-2 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary shrink-0">
            <Paperclip className="w-5 h-5" />
          </Button>
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask Mowjo to add a service..." 
            className="border-0 focus-visible:ring-0 bg-transparent shadow-none h-10"
          />
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary shrink-0">
            <Mic className="w-5 h-5" />
          </Button>
          <Button onClick={handleSend} size="icon" className="rounded-lg shrink-0 shadow-md hover:shadow-lg transition-all">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}