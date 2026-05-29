import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, HealthReport } from "../types";
import { MessageSquare, Send, Bot, User, Clock, HeartHandshake } from "lucide-react";

interface ChatCompanionProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isChatLoading: boolean;
  activeReport: HealthReport | null;
}

export default function ChatCompanion({ 
  messages, 
  onSendMessage, 
  isChatLoading, 
  activeReport 
}: ChatCompanionProps) {
  const [inputText, setInputText] = useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "What should I discuss with a doctor?",
    "Explain what urgency level means.",
    "Share lifestyle tips for heart health.",
    "Detail typical warning signs of complications."
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  const handleQuickQuestionClick = (q: string) => {
    onSendMessage(q);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatLoading]);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col h-[520px]" id="chat-companion-panel">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-indigo-50/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 font-sans">Medcare AI Patient Companion</h4>
            <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Online Assistant
            </p>
          </div>
        </div>
        <HeartHandshake className="w-5 h-5 text-indigo-400" />
      </div>

      {/* Messages Scrollbox */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/20">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
            <MessageSquare className="w-8 h-8 text-slate-300" />
            <p className="text-xs font-semibold text-slate-600">Medcare Dialogue Portal</p>
            <p className="text-[11px] text-slate-400 max-w-[240px] leading-relaxed">
              Ask any follow-up questions regarding metrics, clinical jargon, or timeline symptoms. Try using a quick-ask below.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m) => {
              const isAssistant = m.sender === "assistant";
              return (
                <div 
                  key={m.id} 
                  className={`flex items-start gap-2.5 max-w-[85%] ${
                    isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg flex-shrink-0 ${
                    isAssistant ? "bg-indigo-100 text-indigo-700" : "bg-slate-200 text-slate-700"
                  }`}>
                    {isAssistant ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>

                  <div>
                    <div className={`p-3 rounded-2xl text-xs sm:text-xs leading-relaxed ${
                      isAssistant 
                        ? "bg-white text-slate-700 border border-slate-100 rounded-tl-none shadow-sm" 
                        : "bg-indigo-600 text-white rounded-tr-none"
                    }`}>
                      {m.text}
                    </div>
                    <div className={`text-[9px] text-slate-400 mt-1 flex items-center gap-1 font-mono ${
                      isAssistant ? "justify-start" : "justify-end"
                    }`}>
                      <Clock className="w-2.5 h-2.5" />
                      {m.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}
            
            {isChatLoading && (
              <div className="flex items-start gap-2.5 max-w-[80%] mr-auto">
                <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700 flex-shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-slate-100 text-slate-400 text-xs p-3.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-200" />
                  <span className="text-[10px] text-slate-500 font-medium">Doctor AI is writing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Quick Asks suggestions */}
      {messages.length === 0 && (
        <div className="p-3 bg-slate-50/50 border-t border-slate-100 gap-1.5 flex flex-wrap">
          {quickQuestions.map((q) => (
            <button
              onClick={() => handleQuickQuestionClick(q)}
              key={q}
              className="text-[10px] bg-white hover:bg-slate-50 text-slate-600 px-2.5 py-1.5 rounded-lg border border-slate-200 text-left transition font-medium"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Message Input Bar */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isChatLoading ? "Generating response..." : "Ask follow-up questions..."}
          disabled={isChatLoading}
          className="flex-1 p-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-505 text-slate-700 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isChatLoading}
          className={`p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition flex items-center justify-center ${
            !inputText.trim() || isChatLoading ? "opacity-40 cursor-not-allowed" : ""
          }`}
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
