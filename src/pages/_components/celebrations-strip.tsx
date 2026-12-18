import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { KIND_META, SAMPLE_POSTS } from "@/lib/feed-data.ts";

const CELEBRATIONS = SAMPLE_POSTS.filter((p) => p.kind !== "post" && p.image).slice(0, 3);

export default function CelebrationsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Love stories</p>
          <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Celebrated by the church family</h2>
        </div>
        <Button asChild className="rounded-full">
          <Link to="/feed">
            Open the feed <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="grid gap-6 pt-10 md:grid-cols-3">
        {CELEBRATIONS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <Link
              to={`/feed#${p.id}`}
              className="group relative block aspect-[4/5] cursor-pointer overflow-hidden rounded-3xl"
            >
              <img
                src={p.image}
                alt={p.author.name}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-[#D4A93C] px-3 py-1 text-xs font-semibold text-[#1a1024]">
                <Sparkles className="size-3.5" /> {KIND_META[p.kind].badge}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-serif text-2xl font-semibold">{p.author.name}</p>
                <p className="line-clamp-2 pt-1 text-sm text-white/80">{p.text}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
