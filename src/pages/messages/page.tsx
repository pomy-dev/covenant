import { useMemo, useState } from "react";
import { CalendarDays, Check, CheckCheck, ChevronLeft, CircleHelp, Heart, ImagePlus, MoreHorizontal, Paperclip, Phone, Search, Send, Smile, Sparkles, Video } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { MEMBERS } from "@/lib/sample-data.ts";
import { cn } from "@/lib/utils.ts";
import { toast } from "sonner";

type Message = { id: string; text: string; time: string; mine?: boolean; kind?: "date" | "affirmation" };
type Thread = { id: string; memberId: string; preview: string; time: string; unread?: number; online?: boolean; messages: Message[] };
const initialThreads: Thread[] = [
  {
    id: "amara", memberId: "amara-okafor", preview: "That sounds lovely! Let me check my schedule 😊", time: "10:42 AM", unread: 2, online: true, messages: [
      { id: "a1", text: "Hi Amara! I saw your post about the children's outreach. It looks like such a beautiful way to spend a Saturday.", time: "10:31 AM" },
      { id: "a2", text: "Thank you, Daniel! We always need extra hands. You should come along next time!", time: "10:35 AM" },
      { id: "a3", text: "I'd love to. Maybe we could grab coffee after the service this Sunday and talk more?", time: "10:39 AM", mine: true },
      { id: "a4", text: "That sounds lovely! Let me check my schedule 😊", time: "10:42 AM" },
    ]
  },
  {
    id: "zawadi", memberId: "zawadi-kamau", preview: "Thank you for the kind words! 🙏", time: "Yesterday", messages: [
      { id: "z1", text: "I really enjoyed your thoughts on the devotional this morning.", time: "Yesterday" },
      { id: "z2", text: "Thank you for the kind words! 🙏", time: "Yesterday" },
    ]
  },
  {
    id: "esther", memberId: "esther-boateng", preview: "Would love to hear more about it", time: "Tue", messages: [
      { id: "e1", text: "Our young professionals fellowship is planning a community legal clinic.", time: "Tue" },
      { id: "e2", text: "Would love to hear more about it", time: "Tue" },
    ]
  },
  {
    id: "naledi", memberId: "naledi-dlamini", preview: "You: Those photos are beautiful!", time: "Mon", messages: [
      { id: "n1", text: "Just posted a few photos from our worship night ✨", time: "Mon" },
      { id: "n2", text: "Those photos are beautiful!", time: "Mon", mine: true },
    ]
  },
  {
    id: "michael", memberId: "michael-otieno", preview: "God bless you too, Daniel!", time: "Sun", messages: [
      { id: "m1", text: "Thanks for helping with the livestream setup.", time: "Sun" },
      { id: "m2", text: "God bless you too, Daniel!", time: "Sun" },
    ]
  },
];

export default function MessagesPage() {
  const [threads, setThreads] = useState(initialThreads);
  const [activeId, setActiveId] = useState("amara");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [showPlan, setShowPlan] = useState(false);
  const active = threads.find((t) => t.id === activeId) ?? threads[0];
  const member = MEMBERS.find((m) => m.id === active?.memberId)!;
  const filtered = useMemo(() => threads.filter((t) => MEMBERS.find((m) => m.id === t.memberId)?.name.toLowerCase().includes(query.toLowerCase())), [threads, query]);
  const send = () => {
    const text = draft.trim(); if (!text || !active) return;
    const now = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setThreads((all) => all.map((t) => t.id === activeId ? { ...t, preview: `You: ${text}`, time: now, messages: [...t.messages, { id: `new-${Date.now()}`, text, time: now, mine: true }] } : t)); setDraft("");
  };
  const planDate = () => {
    const now = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setThreads((all) => all.map((t) => t.id === activeId ? { ...t, preview: "Date idea shared", time: now, messages: [...t.messages, { id: `date-${Date.now()}`, text: "Coffee & conversation · Sunday, 3:00 PM · The Garden Café", time: now, mine: true, kind: "date" }] } : t));
    setShowPlan(false); toast.success("Date idea shared in your conversation");
  };
  return <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:py-10">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Stay connected</p><h1 className="font-serif text-4xl font-semibold sm:text-5xl">Messages</h1><p className="mt-1 text-muted-foreground">Good conversations grow from shared faith and a little courage.</p></div><div className="flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm text-foreground"><Sparkles className="size-4 text-primary" /> Be kind, be intentional</div></div>
    <div className="grid h-[min(720px,calc(100vh-190px))] min-h-[560px] overflow-hidden rounded-3xl border bg-card shadow-sm md:grid-cols-[310px_1fr]">
      <aside className={cn("flex min-h-0 flex-col border-r", activeId && "hidden md:flex")}>
        <div className="border-b p-5"><div className="mb-4 flex items-center justify-between"><h2 className="font-serif text-2xl font-semibold">Your conversations</h2><button onClick={() => toast("Start a conversation from a member's profile")} className="rounded-full p-2 text-muted-foreground hover:bg-secondary"><MoreHorizontal className="size-5" /></button></div><div className="relative"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conversations" className="h-10 rounded-full pl-9" /></div></div>
        <div className="min-h-0 flex-1 overflow-y-auto p-2">{filtered.map((t) => { const m = MEMBERS.find((p) => p.id === t.memberId)!; return <button key={t.id} onClick={() => { setActiveId(t.id); setThreads((all) => all.map((x) => x.id === t.id ? { ...x, unread: 0 } : x)); }} className={cn("flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-secondary/70", activeId === t.id && "bg-primary/8 ring-1 ring-primary/15")}><span className="relative shrink-0"><Avatar className="size-12"><AvatarImage src={m.photo} /><AvatarFallback>{m.name.slice(0, 1)}</AvatarFallback></Avatar>{t.online && <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-card bg-emerald-500" />}</span><span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-2"><span className="truncate font-semibold">{m.name}</span><span className="shrink-0 text-[11px] text-muted-foreground">{t.time}</span></span><span className="mt-1 flex items-center justify-between gap-2"><span className="truncate text-xs text-muted-foreground">{t.preview}</span>{t.unread ? <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">{t.unread}</span> : null}</span></span></button>; })}{!filtered.length && <p className="p-6 text-center text-sm text-muted-foreground">No conversations found.</p>}</div>
        <div className="m-3 rounded-2xl bg-accent/15 p-4"><div className="flex gap-2"><Heart className="mt-0.5 size-4 shrink-0 text-primary" /><div><p className="text-sm font-semibold">A thoughtful reminder</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Take your time getting to know one another. Healthy relationships grow with care.</p></div></div></div>
      </aside>
      <section className={cn("flex min-h-0 flex-col", !activeId && "hidden md:flex")}>
        <div className="flex items-center gap-3 border-b px-4 py-3 sm:px-6"><button onClick={() => setActiveId("")} className="rounded-full p-2 hover:bg-secondary md:hidden"><ChevronLeft className="size-5" /></button><Avatar className="size-11"><AvatarImage src={member.photo} /><AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback></Avatar><div className="min-w-0 flex-1"><p className="truncate font-semibold">{member.name}</p><p className="text-xs text-muted-foreground">{active.online ? "Online now" : `${member.role} · ${member.city}`}</p></div><button onClick={() => toast("Voice calls are coming soon")} className="hidden rounded-full p-2 text-muted-foreground hover:bg-secondary sm:block"><Phone className="size-4" /></button><button onClick={() => toast("Video calls are coming soon")} className="hidden rounded-full p-2 text-muted-foreground hover:bg-secondary sm:block"><Video className="size-4" /></button><button onClick={() => toast("This conversation is a demo")} className="rounded-full p-2 text-muted-foreground hover:bg-secondary"><MoreHorizontal className="size-5" /></button></div>
        <div className="flex items-center justify-center gap-2 border-b bg-accent/10 px-3 py-2 text-xs text-muted-foreground"><CircleHelp className="size-3.5 text-primary" /> Keep conversations respectful and centered on getting to know each other.</div>
        <div className="flex-1 space-y-4 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/50 via-background to-background px-4 py-6 sm:px-8">{active.messages.map((msg) => <div key={msg.id} className={cn("flex", msg.mine ? "justify-end" : "justify-start")}><div className={cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:max-w-[72%]", msg.mine ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md border bg-card")}>{msg.kind === "date" && <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-accent"><CalendarDays className="size-3.5" /> A date idea</p>}<p>{msg.text}</p><p className={cn("mt-1.5 flex items-center justify-end gap-1 text-[10px]", msg.mine ? "text-primary-foreground/70" : "text-muted-foreground")}>{msg.time}{msg.mine && <CheckCheck className="size-3" />}</p></div></div>)}<div className="flex justify-center"><span className="rounded-full bg-secondary px-3 py-1 text-[10px] text-muted-foreground">Today · Conversation is private</span></div></div>
        <div className="border-t bg-card p-3 sm:p-4"><div className="mb-3 flex flex-wrap gap-2"><Button variant="outline" size="sm" className="h-8 rounded-full text-xs" onClick={() => setShowPlan(true)}><CalendarDays className="mr-1.5 size-3.5" /> Plan a holy date</Button><Button variant="outline" size="sm" className="h-8 rounded-full text-xs" onClick={() => toast("Choose a pastor or trusted member from their profile to request an affirmation.")}><Heart className="mr-1.5 size-3.5" /> Request an affirmation</Button></div><form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2"><button type="button" onClick={() => toast("Attachments are coming soon")} className="hidden rounded-full p-2 text-muted-foreground hover:bg-secondary sm:block"><Paperclip className="size-5" /></button><div className="relative flex-1"><Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write a thoughtful message…" className="h-11 rounded-full pr-20" /><div className="absolute right-2 top-1/2 flex -translate-y-1/2"><button type="button" onClick={() => setDraft((d) => `${d}😊`)} className="rounded-full p-2 text-muted-foreground hover:bg-secondary"><Smile className="size-4" /></button><button type="button" onClick={() => toast("Photo sharing is coming soon")} className="rounded-full p-2 text-muted-foreground hover:bg-secondary"><ImagePlus className="size-4" /></button></div></div><Button type="submit" size="icon" className="size-11 shrink-0 rounded-full"><Send className="size-4" /></Button></form></div>
      </section>
    </div>
    {showPlan && <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setShowPlan(false)}><div className="w-full max-w-md rounded-3xl border bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}><div className="mb-4 grid size-12 place-items-center rounded-2xl bg-accent/20 text-primary"><CalendarDays className="size-6" /></div><h2 className="font-serif text-3xl font-semibold">Plan a holy date</h2><p className="mt-1 text-sm text-muted-foreground">Share a thoughtful, low-pressure date idea with {member.name.split(" ")[0]}.</p><div className="mt-5 grid gap-3"><label className="text-sm font-medium">Activity<Input defaultValue="Coffee & conversation" className="mt-1.5 rounded-xl" /></label><div className="grid grid-cols-2 gap-3"><label className="text-sm font-medium">Day<Input type="date" className="mt-1.5 rounded-xl" /></label><label className="text-sm font-medium">Time<Input type="time" defaultValue="15:00" className="mt-1.5 rounded-xl" /></label></div><label className="text-sm font-medium">Place<Input defaultValue="The Garden Café" className="mt-1.5 rounded-xl" /></label></div><div className="mt-6 flex justify-end gap-2"><Button variant="ghost" onClick={() => setShowPlan(false)}>Cancel</Button><Button onClick={planDate} className="rounded-full"><Check className="mr-2 size-4" /> Share idea</Button></div></div></div>}
  </div>;
}
