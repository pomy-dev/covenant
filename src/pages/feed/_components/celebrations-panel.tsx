import { motion } from "motion/react";
import { format, isFuture, parseISO } from "date-fns";
import { CalendarHeart, Gem } from "lucide-react";
import type { FeedPost } from "@/hooks/use-feed.ts";

// Sidebar spotlight of upcoming weddings and recent engagements
export default function CelebrationsPanel({ posts }: { posts: FeedPost[] }) {
  const upcoming = posts
    .filter((p) => p.kind === "wedding" && p.announcement && isFuture(parseISO(p.announcement.date)))
    .sort((a, b) => (a.announcement?.date ?? "").localeCompare(b.announcement?.date ?? ""));
  const engaged = posts.filter((p) => p.kind === "engagement").slice(0, 4);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0f6e] via-[#2a0b4d] to-[#0f0a17] p-6 text-white">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C76A]">
          <CalendarHeart className="size-4" /> Upcoming weddings
        </p>
        <div className="space-y-3 pt-4">
          {upcoming.length === 0 && <p className="text-sm text-white/70">No upcoming weddings yet.</p>}
          {upcoming.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => jump(p.id)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-2xl bg-white/5 p-3 text-left transition-colors hover:bg-white/10"
            >
              <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#D4A93C] text-[#1a1024]">
                <span className="text-[10px] font-bold uppercase leading-none">
                  {format(parseISO(p.announcement?.date ?? ""), "MMM")}
                </span>
                <span className="font-serif text-xl font-semibold leading-none">
                  {format(parseISO(p.announcement?.date ?? ""), "d")}
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold">{p.author.name}</p>
                <p className="truncate text-xs text-white/70">{p.announcement?.venue ?? p.author.subtitle}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border bg-card p-6">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <Gem className="size-4" /> Newly engaged
        </p>
        <div className="space-y-3 pt-4">
          {engaged.map((p) => (
            <button
              key={p.id}
              onClick={() => jump(p.id)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-secondary"
            >
              {p.image ? (
                <img src={p.image} alt="" className="size-12 shrink-0 rounded-full object-cover ring-2 ring-accent" />
              ) : (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Gem className="size-5 text-accent-foreground" />
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate font-semibold">{p.author.name}</p>
                <p className="truncate text-xs text-muted-foreground">{p.author.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
