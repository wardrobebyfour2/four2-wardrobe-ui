import { useState, useEffect, useRef } from "react";
import { Send, User, Bot, RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { suggestOutfit, OutfitSuggestion } from "@/lib/mockAI";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  suggestion?: OutfitSuggestion;
}

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "ai",
      content: "Good morning. I am your personal stylist. What is on your agenda today? I can assist with outfit planning, rotation management, and weather-appropriate adjustments."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const suggestion = await suggestOutfit(userMsg.content, []);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: suggestion.text,
        suggestion: suggestion
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col md:flex-row max-w-7xl mx-auto w-full p-4 gap-4">
      {/* Sidebar - Context & Status */}
      <div className="w-full md:w-80 space-y-4">
        <Card className="p-4 bg-muted/30 border-muted">
          <h3 className="font-serif font-semibold mb-3 flex items-center gap-2">
            <RotateCcw className="h-4 w-4" /> Rotation Status
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span>Current Cycle</span>
              <Badge variant="outline">Day 3 / 10</Badge>
            </div>
            <div className="flex justify-between items-center text-muted-foreground">
              <span>Next Dry Clean</span>
              <span>1 wear left</span>
            </div>
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground mb-2">Locked Rule:</p>
              <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 p-2 rounded text-xs flex gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Full suit (blazer + trousers + waistcoat) must be cleaned together.</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-muted/30 border-muted hidden md:block">
          <h3 className="font-serif font-semibold mb-3">Today's Non-Negotiables</h3>
          <ul className="text-sm space-y-2 list-disc list-inside text-muted-foreground">
            <li>Cane in right hand</li>
            <li>Sleeve rolls: 0 (Temp &lt; 20°C)</li>
            <li>Pocket square: Puff fold</li>
          </ul>
        </Card>
      </div>

      {/* Main Chat Area */}
      <Card className="flex-1 flex flex-col overflow-hidden shadow-sm border-muted">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                
                <div className={`flex flex-col gap-2 max-w-[80%]`}>
                  <div className={`p-3 rounded-lg text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>

                  {msg.suggestion && (
                    <div className="bg-card border rounded-lg p-4 space-y-3 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif font-medium">Recommended Ensemble</h4>
                        <Badge variant="secondary" className="text-xs">Match Score: 98%</Badge>
                      </div>
                      <ul className="space-y-2">
                        {msg.suggestion.items.map((item, idx) => (
                          <li key={idx} className="text-sm flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="pt-3 border-t flex gap-2">
                         <Button size="sm" className="w-full" variant="outline">
                           <CheckCircle2 className="mr-2 h-4 w-4" /> Log as Worn
                         </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-muted p-3 rounded-lg flex items-center gap-1">
                  <span className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" />
                  <span className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce delay-75" />
                  <span className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce delay-150" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Where are you going today? (e.g. 'Wedding in Italy', 'Board meeting')"
              className="flex-1"
              data-testid="input-chat"
            />
            <Button type="submit" size="icon" disabled={!input.trim() || isTyping} data-testid="button-send">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
