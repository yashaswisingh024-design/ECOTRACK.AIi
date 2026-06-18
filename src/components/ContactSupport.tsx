import React from "react";
import { UserProfile } from "../types";
import { Send, User, Trees, Mail, ShieldCheck, Heart } from "lucide-react";

interface ContactSupportProps {
  profile: UserProfile;
}

export default function ContactSupport({ profile }: ContactSupportProps) {
  const [ticketSubject, setTicketSubject] = React.useState<string>("");
  const [ticketMessage, setTicketMessage] = React.useState<string>("");
  const [supportTickets, setSupportTickets] = React.useState<Array<{
    id: string;
    subject: string;
    message: string;
    date: string;
    status: string;
  }>>([
    {
      id: "t-1",
      subject: "Utility conversion check",
      message: "Is natural gas calculated differently from LPG heating oil in the Energy footprint models?",
      date: "2026-06-15",
      status: "Answered: Gas uses 5.3 kg/therm, heating oil uses 10.1 kg/gallon"
    }
  ]);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;

    const newTicket = {
      id: "t-" + Date.now(),
      subject: ticketSubject,
      message: ticketMessage,
      date: new Date().toISOString().split("T")[0],
      status: "Pending Investigation (EcoTrack Agent will reply shortly)"
    };

    setSupportTickets(prev => [newTicket, ...prev]);
    setTicketSubject("");
    setTicketMessage("");
    setSuccessMsg("🎉 Thank you! Your carbon support ticket was initialized. Our structural climate moderators will review and notify you.");
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  return (
    <div id="support-section" className="space-y-8 pb-16 animate-fade-in max-w-4xl mx-auto">
      
      {/* Page description */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Heart className="w-6 h-6 text-emerald-500 animate-pulse" />
          Climate Support & Community Inquiries
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          File support tickets for regulatory compliance audits, carbon factor adjustments, or community proposals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
        
        {/* Support ticket submission form (3 columns) */}
        <div className="md:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-850 pb-2">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Submit Carbon Factor validation Questionnaire</h3>
            <p className="text-[11px] text-slate-400">File an issue or suggestion regarding environmental algorithms.</p>
          </div>

          {successMsg && (
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-300 font-medium rounded-xl leading-relaxed">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmitTicket} className="space-y-4 text-xs font-semibold">
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-300">Subject / Category</label>
              <input
                type="text"
                placeholder="e.g. Electricity scope 2 factor, Custom business limits"
                required
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-300">Describe suggestion in detail</label>
              <textarea
                rows={4}
                placeholder="Write your suggestions, queries, or feature requests here..."
                required
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-650 hover:from-emerald-450 hover:to-teal-550 text-slate-950 font-bold rounded-xl transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer text-xs"
              id="support-submit-ticket"
            >
              Send Support Ticket
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Contact Details and Directory (2 columns) */}
        <div className="md:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-850 pb-2">Our Directory</h3>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <Mail className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-white">General Inquiries</p>
                  <p className="text-slate-400 mt-0.5">support@ecotrack.ai</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-white">ESG & Compliance Auditing</p>
                  <p className="text-slate-400 mt-0.5">compliance@ecotrack.ai</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Trees className="w-5 h-5 text-teal-500 animate-spin-slow flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-white">Reforestation Cooperatives</p>
                  <p className="text-slate-400 mt-0.5">offset-projects@ecotrack.ai</p>
                </div>
              </div>
            </div>
          </div>

          {/* Submitted tickets thread */}
          {supportTickets.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-450 uppercase tracking-wider">Your Support Tickets</h3>
              
              <div className="space-y-3">
                {supportTickets.map((t) => (
                  <div key={t.id} className="p-4 rounded-xl border border-slate-150 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-slate-800 dark:text-white truncate max-w-[150px]">{t.subject}</h4>
                      <span className="text-[9px] text-slate-400">{t.date}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed italic">"{t.message}"</p>
                    <div className="p-2 rounded bg-emerald-500/10 text-[10px] text-emerald-600 dark:text-emerald-300 font-bold border border-transparent leading-relaxed text-left">
                      {t.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
