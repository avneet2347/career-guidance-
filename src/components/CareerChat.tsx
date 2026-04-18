import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { Profile, CareerMatch } from "@/lib/careerEngine";

interface CareerChatProps {
  profile: Profile;
  topMatch: CareerMatch | undefined;
  assessmentId: string | null;
}

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED = [
  "How do I prepare for my top career?",
  "What if I score lower than expected?",
  "Best entrance exams for me?",
  "How to convince my parents?",
];

export const CareerChat = ({ profile, topMatch, assessmentId }: CareerChatProps) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    if (trimmed.length > 1000) {
      toast.error("Message too long (max 1000 chars)");
      return;
    }

    const userMsg: Msg = { role: "user", content: trimmed };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    // Save user message
    if (assessmentId) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("chat_messages").insert({
          user_id: user.id,
          assessment_id: assessmentId,
          role: "user",
          content: trimmed,
        });
      }
    }

    let assistantSoFar = "";
    const upsertAssistant = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/career-chat`;
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: newMessages,
          profile: {
            name: profile.name,
            stream: profile.stream,
            marks: profile.marks,
            confusion: profile.confusion,
            interests: profile.interests,
            skills: profile.skills,
            dream: profile.dream,
            topMatch: topMatch?.title,
          },
        }),
      });

      if (resp.status === 429) { toast.error("Slow down — too many requests."); setLoading(false); return; }
      if (resp.status === 402) { toast.error("AI credits exhausted. Add funds in Lovable workspace."); setLoading(false); return; }
      if (!resp.ok || !resp.body) throw new Error("Stream failed");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let done = false;

      while (!done) {
        const { done: streamDone, value } = await reader.read();
        if (streamDone) break;
        buffer += decoder.decode(value, { stream: true });

        let idx: number;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") { done = true; break; }
          try {
            const parsed = JSON.parse(json);
            const c = parsed.choices?.[0]?.delta?.content;
            if (c) upsertAssistant(c);
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      // Save assistant message
      if (assessmentId && assistantSoFar) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase.from("chat_messages").insert({
            user_id: user.id,
            assessment_id: assessmentId,
            role: "assistant",
            content: assistantSoFar,
          });
        }
      }
    } catch (e) {
      console.error(e);
      toast.error("Chat failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-warm shadow-elegant transition-all hover:scale-110",
          open && "scale-90"
        )}
        aria-label="Open career chatbot"
      >
        {open ? <X className="h-6 w-6 text-primary" /> : <MessageCircle className="h-6 w-6 text-primary" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 z-40 flex h-[600px] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-elegant animate-scale-in md:right-6">
          {/* Header */}
          <div className="bg-gradient-hero p-5 text-primary-foreground">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <div className="font-serif text-lg font-semibold">PathFinder AI</div>
            </div>
            <div className="mt-1 text-xs text-primary-foreground/70">
              Your personal career counsellor · Based on your profile
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.length === 0 && (
              <div>
                <div className="rounded-2xl bg-accent-soft p-4 text-sm text-foreground">
                  Hi {profile.name.split(" ")[0]}! 👋 I've reviewed your profile. Ask me anything about
                  {topMatch ? <> <strong>{topMatch.title}</strong> or any other path</> : " your career"} — exams, courses, salary, skills, or how to deal with confusion.
                </div>
                <div className="mt-4 space-y-2">
                  {SUGGESTED.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="block w-full rounded-xl border border-border bg-background px-4 py-2.5 text-left text-sm text-foreground transition-all hover:border-accent hover:bg-accent-soft"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                  m.role === "user"
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                )}
              >
                {m.role === "assistant" ? (
                  <div className="prose prose-sm max-w-none prose-headings:font-serif prose-headings:text-primary prose-p:my-2 prose-strong:text-primary prose-ul:my-2 prose-li:my-0">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  m.content
                )}
              </div>
            ))}

            {loading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex items-center gap-2 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="border-t border-border p-4"
          >
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your career..."
                disabled={loading}
                maxLength={1000}
                className="flex-1"
              />
              <Button type="submit" disabled={loading || !input.trim()} size="icon" className="rounded-full">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};
