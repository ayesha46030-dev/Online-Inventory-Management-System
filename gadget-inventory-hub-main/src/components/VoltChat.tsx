import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, X, Send } from "lucide-react";
import { useInventory } from "@/context/InventoryContext";
import { LOW_STOCK_THRESHOLD } from "@/data/products";

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

const getAIResponse = (msg: string, context: { totalProducts: number; lowStockCount: number; totalValue: number; lowStockItems: string[] }): string => {
  const lower = msg.toLowerCase();

  if (lower.includes("low stock") || lower.includes("restock") || lower.includes("running low")) {
    if (context.lowStockCount === 0) return "All your products are well-stocked! No items below the threshold right now. 🎉";
    return `Stock alert: ${context.lowStockCount} item(s) running low:\n\n${context.lowStockItems.map(i => `• ${i}`).join("\n")}\n\nWould you like me to draft a restock order?`;
  }
  if (lower.includes("total") || lower.includes("how many") || lower.includes("inventory")) {
    return `You currently have **${context.totalProducts} products** in your inventory with a total value of **$${context.totalValue.toLocaleString()}**. ${context.lowStockCount > 0 ? `⚠️ ${context.lowStockCount} items need restocking.` : "Everything looks healthy!"}`;
  }
  if (lower.includes("help") || lower.includes("what can")) {
    return "I'm Volt AI — your inventory assistant. I can help with:\n\n• **Stock alerts** — Ask about low stock items\n• **Inventory summary** — Get quick stats\n• **Restock suggestions** — I'll draft orders for you\n• **Product insights** — Category breakdowns\n\nJust ask!";
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `Hey! 👋 I'm Volt AI. You have ${context.totalProducts} products tracked. ${context.lowStockCount > 0 ? `Heads up — ${context.lowStockCount} items are running low.` : "All stock levels look good."} How can I help?`;
  }
  if (lower.includes("category") || lower.includes("categories")) {
    return "Your inventory spans categories like Headphones, Smart Devices, Chargers & Cables, Accessories, and Speakers. Want a breakdown of stock per category?";
  }
  return `I noticed you're asking about "${msg.slice(0, 30)}..." — I can help with stock checks, restock suggestions, and inventory insights. Try asking "What's running low?" or "Show me inventory summary."`;
};

const VoltChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "assistant", content: "Hey! I'm Volt AI. Ask me about your stock levels, low stock alerts, or inventory insights. ⚡" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { products } = useInventory();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: ChatMsg = { role: "user", content: input };
    const lowStockItems = products.filter(p => p.stock <= LOW_STOCK_THRESHOLD);
    const context = {
      totalProducts: products.length,
      lowStockCount: lowStockItems.length,
      totalValue: products.reduce((s, p) => s + p.price * p.stock, 0),
      lowStockItems: lowStockItems.map(p => `${p.name} (${p.stock} left)`),
    };
    const reply: ChatMsg = { role: "assistant", content: getAIResponse(input, context) };
    setMessages(prev => [...prev, userMsg, reply]);
    setInput("");
  };

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg volt-transition hover:scale-105 lg:bottom-8"
      >
        {open ? <X className="h-5 w-5" /> : <Zap className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-40 right-6 z-50 flex h-[420px] w-[340px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl lg:bottom-24"
          >
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-border bg-primary px-4 py-3">
              <Zap className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm font-semibold text-primary-foreground">Volt AI</span>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}>
                    {m.content.split("\n").map((line, j) => (
                      <span key={j}>
                        {line.replace(/\*\*(.*?)\*\*/g, "«$1»").split(/«|»/).map((seg, k) =>
                          k % 2 === 1 ? <strong key={k}>{seg}</strong> : seg
                        )}
                        {j < m.content.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-border p-3">
              <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your inventory..."
                  className="flex-1 rounded-xl border-none bg-muted px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30"
                />
                <button type="submit" className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground volt-transition hover:bg-primary/90">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoltChat;
