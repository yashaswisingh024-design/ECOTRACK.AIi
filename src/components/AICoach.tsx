import React from "react";
import { UserProfile, ChatMessage } from "../types";
import { Sparkles, Send, Bot, User, ArrowRight, MessageSquareCode } from "lucide-react";

interface AICoachProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export default function AICoach({ profile, setProfile }: AICoachProps) {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: "g-1",
      role: "assistant",
      content: `Hello! I am **EcoTrack's AI Sustainability Coach**. I am backed by a Google Gemini neural framework running on an Express.js pipeline.

By analyzing your saved diagnostic configurations:
${
  profile.history.length > 0
    ? `- Average Emissions: **${Math.round(profile.history[profile.history.length - 1].computedTotal)} kg CO₂e/month**\n- Core footprint driver: **${
        profile.history[profile.history.length - 1].computedTransport > 100 
          ? "Car fossil travel" 
          : profile.history[profile.history.length - 1].computedFood > 100 
            ? "Livestock diets" 
            : "Utility electrical grid"
      }**`
    : "- *Calculator footprint not yet estimated — fill out the 'Calculator' form to give me core statistics!*"
}

How can I help you design custom emissions reduction plans, calculate heat-loss thresholds, compare EV mileage averages, or suggest green habits?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputMessage, setInputMessage] = React.useState<string>("");
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const threadEndRef = React.useRef<HTMLDivElement>(null);

  // Auto-Scroll helper
  React.useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const presetQuestions = [
    "Suggest commuter solutions for a 15-mile drive",
    "Generate a 3-day vegan reduction plan",
    "How does composting affect methane?",
    "Show carbon offset parameters of planting trees"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Map previous message history to proxy server format
      const historyPayload = messages.slice(-8).map(m => ({
        role: m.role,
        content: m.content
      }));

      // Grab current carbon variables as contextual assistant guidance
      const lastLog = profile.history.length > 0 ? profile.history[profile.history.length - 1] : null;
      const contextPayload = {
        profileName: profile.name,
        recentEmissions: lastLog ? lastLog.computedTotal : 0,
        primarySource: lastLog 
          ? [
              { name: "Transport", val: lastLog.computedTransport },
              { name: "Utilities", val: lastLog.computedEnergy },
              { name: "Diet", val: lastLog.computedFood },
              { name: "Waste", val: lastLog.computedWaste },
              { name: "Shopping", val: lastLog.computedShopping },
            ].reduce((prev, current) => (prev.val > current.val) ? prev : current).name 
          : "Not calculated"
      };

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload,
          context: contextPayload
        })
      });

      if (!response.ok) {
        throw new Error("Received a heavy response error from the carbon proxy server.");
      }

      const data = await response.json();
      
      const coachMsg: ChatMessage = {
        id: "a-" + Date.now(),
        role: "assistant",
        content: data.text || "I was unable to draft a solution for that prompt. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, coachMsg]);

      // Grant 'MessageSquare' AI coach badge on first conversation check-in!
      const alreadyHasAIBadge = profile.badges.some(b => b.id === "bg-ai");
      if (!alreadyHasAIBadge) {
        setProfile(prev => {
          const updated = {
            ...prev,
            badges: [
              ...prev.badges,
              {
                id: "bg-ai",
                title: "Green Conversationalist",
                description: "Interacted with your server-side AI Coach for customized environmental ideas.",
                icon: "MessageSquare",
                unlockedAt: new Date().toISOString(),
                category: "ai"
              }
            ]
          };
          localStorage.setItem("ecotrack_user_profile", JSON.stringify(updated));
          return updated;
        });
      }

    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: "err-" + Date.now(),
        role: "assistant",
        content: `⚠️ **Server connection failure.** We couldn't connect to the local Express backend endpoint. \n\nError: *${err.message || "Endpoint error"}*. Make sure the server process is alive!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const parseMarkdownMessage = (txt: string) => {
    // Simple robust custom markdown parse to prevent NPM library blockings on React 19
    const lines = txt.split("\n");
    return lines.map((line, idx) => {
      let trimmed = line.trim();
      
      // Headers
      if (trimmed.startsWith("###")) {
        return <h4 key={idx} className="text-sm font-bold text-teal-800 dark:text-teal-300 mt-3 mb-1.5">{trimmed.replace("###", "").trim()}</h4>;
      }
      if (trimmed.startsWith("##")) {
        return <h3 key={idx} className="text-base font-extrabold text-teal-900 dark:text-teal-300 mt-4 mb-2">{trimmed.replace("##", "").trim()}</h3>;
      }
      if (trimmed.startsWith("#")) {
        return <h2 key={idx} className="text-lg font-black text-emerald-700 dark:text-emerald-400 mt-4 mb-2">{trimmed.replace("#", "").trim()}</h2>;
      }

      // Bullets
      if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        const withBold = trimmed.substring(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        return (
          <li key={idx} className="list-disc list-inside ml-2.5 my-1" dangerouslySetInnerHTML={{ __html: withBold }} />
        );
      }
      if (/^\d+\.\s/.test(trimmed)) {
        const textOnly = trimmed.replace(/^\d+\.\s/, "");
        const withBold = textOnly.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        return (
          <li key={idx} className="list-decimal list-inside ml-2.5 my-1" dangerouslySetInnerHTML={{ __html: withBold }} />
        );
      }

      // Paragraph wrapping bold replace
      const formattedHTML = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>");
      return (
        <p key={idx} className="my-1.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedHTML || "&nbsp;" }} />
      );
    });
  };

  return (
    <div id="ai-coach-section" className="space-y-6 pb-16 animate-fade-in max-w-4xl mx-auto">
      
      {/* Description header */}
      <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl">
        <div className="p-2 bg-emerald-500 text-slate-950 rounded-xl">
          <Bot className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
            AI Sustainability Coach
            <span className="text-[10px] font-bold py-0.5 px-2 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 uppercase rounded">Gemini-Powered</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ask complex environment reduction queries. Our chatbot handles energy math, dietary calculations, and custom planning.
          </p>
        </div>
      </div>

      {/* Main Chat Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left presets column (Hidden on mobile) */}
        <div className="lg:col-span-1 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 p-4 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <MessageSquareCode className="w-4 h-4 text-emerald-500 animate-spin-slow" />
            Quick Starters
          </h3>
          <p className="text-[10px] text-slate-400">Click any preset standard prompt to begin learning quickly:</p>
          
          <div className="flex flex-col gap-2">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                disabled={isLoading}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-left text-[11px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all text-xs line-clamp-3"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Right chat logs container */}
        <div className="lg:col-span-3 border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col h-[500px]">
          
          {/* Thread list */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs" id="ai-chat-thread-box">
            {messages.map((m) => (
              <div 
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Icon wrapper */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white ${
                  m.role === "user" ? "bg-emerald-500" : "bg-slate-800"
                }`}>
                  {m.role === "user" ? <User className="w-4.5 h-4.5" /> : <Bot className="w-4.5 h-4.5" />}
                </div>

                {/* Message bubble */}
                <div className={`p-4 rounded-2xl space-y-1 ${
                  m.role === "user" 
                    ? "bg-emerald-600 text-white rounded-tr-none" 
                    : "bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-800 shadow-sm"
                }`}>
                  <div className="prose prose-sm dark:prose-invert">
                    {parseMarkdownMessage(m.content)}
                  </div>
                  <span className="text-[9px] block text-right mt-1.5 opacity-60">
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 mr-auto items-center">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white text-xs animate-bounce">
                  <Bot className="w-4.5 h-4.5" />
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-200"></span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">EcoCoach querying Gemini-Flash...</span>
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Form input bar */}
          <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask about mileage efficiency, plant diet parameters, heat saving, or carbon offsets..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSendMessage(inputMessage);
                }}
                disabled={isLoading}
                className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 dark:text-white"
                id="ai-chat-input-text"
              />
              
              <button
                onClick={() => handleSendMessage(inputMessage)}
                disabled={isLoading || !inputMessage.trim()}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 text-white font-bold rounded-xl transition-colors disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer text-xs"
                id="ai-chat-send-trigger"
              >
                Send
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
