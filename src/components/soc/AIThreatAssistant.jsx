import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, Terminal, Shield, ChevronUp, ChevronDown } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function AIThreatAssistant() {
  const { assets, incidents } = useSecurity();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'CyberAI SOC Security Assistant online. How can I assist with your threat intelligence today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (userText) => {
    const query = userText || input;
    if (!query.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text: query }];
    setMessages(newMsgs);
    if (!userText) setInput('');

    // Simulate AI Threat response
    setTimeout(() => {
      let aiReply = '';
      const q = query.toLowerCase();
      if (q.includes('firewall') || q.includes('log')) {
        aiReply = `[SOC AUDIT] Evaluated firewall telemetry across ${assets.length} nodes. Core Firewall 01 detected 450 SSH brute force attempts. Recommend rate-limiting subnet 185.220.0.0/16.`;
      } else if (q.includes('zero-day') || q.includes('cve')) {
        aiReply = `[CVE INTEL] CVE-2026-9812 affects NGINX buffer parsing. Patch version v1.28.4 mitigates payload buffer overreads. Enforce WAF rule #991.`;
      } else if (q.includes('summary') || q.includes('report')) {
        aiReply = `[SOC SUMMARY REPORT]\n- Protected Assets: ${assets.length}\n- Active Incidents: ${incidents.filter(i => i.status === 'Active').length}\n- Global Threat Status: STABLE (Threat Level 2)`;
      } else {
        aiReply = `[CYBER AI] Analyzing telemetry context for "${query}". All system signatures are encrypted with TLS 1.3. No unauthorized exfiltration detected.`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-emerald-500 to-purple-600 text-white font-bold text-xs shadow-2xl shadow-cyan-500/40 hover:scale-105 transition-all border border-cyan-300/40"
        >
          <Bot className="w-5 h-5 animate-pulse" />
          <span className="font-heading">Ask CyberAI Assistant</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="glass-panel w-80 sm:w-96 rounded-3xl border border-cyan-500/40 shadow-2xl overflow-hidden flex flex-col h-[460px] animate-fade-in">
          
          {/* Drawer Header */}
          <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-heading">CyberAI Analyst</h3>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active Telemetry AI
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompt Shortcuts */}
          <div className="p-2 bg-slate-950/60 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[10px] font-mono">
            <button
              onClick={() => handleSend('Audit Firewall Logs')}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 hover:bg-cyan-950 shrink-0"
            >
              ⚡ Audit Firewall
            </button>
            <button
              onClick={() => handleSend('Explain Zero-Day CVE')}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-amber-300 hover:bg-amber-950 shrink-0"
            >
              🛡️ Zero-Day Intel
            </button>
            <button
              onClick={() => handleSend('Generate SOC Summary Report')}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300 hover:bg-emerald-950 shrink-0"
            >
              📊 SOC Report
            </button>
          </div>

          {/* Message History */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-cyan-600 text-white rounded-br-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-sans text-xs">{m.text}</pre>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask CyberAI about security logs..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
