import React, { useState } from "react";
import { Drawer } from "./Drawer";
import { Sparkles, Send, Bot, User, RefreshCw, AlertCircle } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";

interface AiCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: "user" | "copilot";
  text: string;
  sources?: string[];
  timestamp: string;
}

export const AiCopilotDrawer: React.FC<AiCopilotDrawerProps> = ({ isOpen, onClose }) => {
  const { machines, orders, inventory, workOrders } = useERPData();
  const [inputPrompt, setInputPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-1",
      sender: "copilot",
      text: "👋 Hello! I am your **FactoryOS 360 AI Copilot**.\n\nI can analyze live OEE telemetry, inventory reorder risks, production bottlenecks, quality rejection logs, and cost variations. What would you like to inspect today?",
      sources: ["Live OEE Telemetry", "Inventory Ledger"],
      timestamp: "Just now",
    },
  ]);

  const quickPrompts = [
    "Analyze overall Factory OEE bottlenecks",
    "Which raw materials need immediate reorder?",
    "Summarize active work orders & progress",
    "Calculate material needs for 50 Standing Desks",
  ];

  const handleSendMessage = async (promptToSend?: string) => {
    const text = (promptToSend || inputPrompt).trim();
    if (!text || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          context: {
            machinesCount: machines.length,
            runningMachines: machines.filter((m) => m.status === "Running").length,
            activeOrders: orders.filter((o) => o.status === "Production").length,
            lowStockItems: inventory.filter((i) => i.availableStock <= i.reorderLevel).map((i) => i.name),
            workOrdersCount: workOrders.length,
          },
        }),
      });

      const data = await response.json();

      const copilotMsg: Message = {
        id: `c-${Date.now()}`,
        sender: "copilot",
        text: data.reply || "No reply received.",
        sources: data.sources,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, copilotMsg]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `c-err-${Date.now()}`,
          sender: "copilot",
          text: "⚠️ Connection error contacting FactoryOS AI Copilot. Please check system server.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="FactoryOS AI Copilot" subtitle="Intelligent Manufacturing Assistant">
      <div className="flex flex-col h-full justify-between">
        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${
                m.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  m.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                }`}
              >
                {m.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              <div
                className={`rounded-xl p-3 text-xs max-w-[85%] leading-relaxed ${
                  m.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>

                {m.sources && m.sources.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1">
                    <span className="text-[10px] text-slate-400 font-semibold">Sources:</span>
                    {m.sources.map((s, idx) => (
                      <span key={idx} className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded text-[10px]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
                <span className="block text-[10px] opacity-60 text-right mt-1">{m.timestamp}</span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-blue-500 font-medium p-2 bg-blue-50/50 dark:bg-blue-950/30 rounded-lg">
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Analyzing factory telemetry data...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-3 pb-2">
          <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5">
            Suggested Analysis Prompts
          </p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                className="rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-[11px] text-slate-700 dark:text-slate-300 hover:border-blue-500 hover:text-blue-500 transition"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask Copilot about OEE, stock, or schedules..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputPrompt.trim() || loading}
              className="rounded-lg bg-blue-600 text-white px-3 py-2 hover:bg-blue-500 disabled:opacity-50 transition"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Drawer>
  );
};
