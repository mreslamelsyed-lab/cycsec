'use client';
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Msg = { role: 'user' | 'assistant'; content: string };

const WELCOME = "Hello! I'm CyX, your CYSECX cybersecurity assistant. I can help you explore our security services, understand cybersecurity concepts, and find the right security solution for your organization. How can I help you today?";
const QUICK = ['Explore CYSECX Services', 'I Need a Penetration Test', 'What Is Red Teaming?', 'Explore Security Monitoring', 'Request a Quote'];

const MAX_HISTORY_SENT = 19;

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('cyx_chat') : null;
    if (saved) { try { setMessages(JSON.parse(saved)); } catch {} }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('cyx_chat', JSON.stringify(messages.slice(-40)));
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const userMsg: Msg = { role: 'user', content: text.trim() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-MAX_HISTORY_SENT) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok && !data.reply) throw new Error('chat_failed');
      setMessages(m => [...m, { role: 'assistant', content: data.reply ?? "I'm having trouble right now. Please contact us directly." }]);
    } catch {
      setMessages(m => [...m, { role: 'assistant', content: "I'm temporarily unavailable. Please try again or reach us via the Contact page." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={cn('fixed bottom-6 right-6 z-40 rounded-full bg-green-primary p-4 shadow-lg hover:bg-green-primary/90 transition', open && 'hidden')}
        aria-label="Open CyX assistant"
      >
        <MessageCircle className="text-white" size={22} />
      </button>
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[560px] w-[min(380px,calc(100vw-2rem))] flex-col rounded-xl border border-border bg-bg-card shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-secondary to-green-subtle flex items-center justify-center text-xs font-bold text-white">Cy</div>
              <div>
                <p className="text-sm font-semibold text-fg">CyX</p>
                <p className="text-xs text-fg-muted">CYSECX Assistant</p>
              </div>
            </div>
            <div className="flex gap-1">
              <button onClick={() => { setMessages([]); localStorage.removeItem('cyx_chat'); }} className="p-2 text-fg-muted hover:text-fg" aria-label="Clear conversation"><Trash2 size={16} /></button>
              <button onClick={() => setOpen(false)} className="p-2 text-fg-muted hover:text-fg" aria-label="Close"><X size={18} /></button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.length === 0 && (
              <div className="space-y-3">
                <div className="rounded-lg bg-bg-secondary px-3 py-2 text-sm text-fg-light whitespace-pre-line">{WELCOME}</div>
                <div className="flex flex-wrap gap-2">
                  {QUICK.map(q => (
                    <button key={q} onClick={() => send(q)} className="rounded-full border border-border px-3 py-1 text-xs text-fg-light hover:border-green-primary hover:text-fg">
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={cn('max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-line',
                m.role === 'user' ? 'ml-auto bg-green-secondary text-white' : 'bg-bg-secondary text-fg-light')}>
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-fg-muted">
                <Loader2 size={14} className="animate-spin" /> CyX is thinking…
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-border p-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask CyX…"
              maxLength={2000}
              className="flex-1 rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-fg-muted focus:outline-none focus:border-green-primary"
              aria-label="Message input"
            />
            <button type="submit" disabled={!input.trim() || loading} className="rounded-md bg-green-primary p-2 text-white disabled:opacity-40" aria-label="Send">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}