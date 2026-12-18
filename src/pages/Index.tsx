import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import MemberCard from "@/components/member-card.tsx";
import Ornament from "@/components/ornament.tsx";
import { CHURCHES, MEMBERS } from "@/lib/sample-data.ts";
import Hero, { HowItWorks } from "./_components/hero.tsx";
import CelebrationsStrip from "./_components/celebrations-strip.tsx";

function FeaturedSingles() {
  return (
    <section className="bg-secondary/50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Featured this week
            </p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Singles ready to be known</h2>
          </div>
          <Button asChild className="rounded-full">
            <Link to="/discover">
              View all <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-10 md:grid-cols-4 md:gap-6">
          {MEMBERS.slice(0, 4).map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Churches() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="space-y-4 text-center">
        <Ornament />
        <h2 className="font-serif text-4xl font-semibold">Congregations on Covenant</h2>
      </div>
      <div className="grid gap-4 pt-10 sm:grid-cols-2 lg:grid-cols-5">
        {CHURCHES.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border bg-card p-5 text-center transition-colors hover:border-accent"
          >
            <p className="font-serif text-xl font-semibold">{c.name}</p>
            <p className="text-xs text-muted-foreground">
              {c.denomination} · {c.city}
            </p>
            <p className="flex items-center justify-center gap-1 pt-3 text-sm font-medium text-primary">
              <Users className="size-4" /> {c.members.toLocaleString()} members
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-6 pb-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#3b0f6e] via-[#2a0b4d] to-[#0f0a17] px-8 py-16 text-center text-white">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[#D4A93C]/30 blur-3xl" />
        <p className="relative font-serif text-2xl italic text-[#E8C76A]">
          {'"He who finds a wife finds a good thing."'}
        </p>
        <h2 className="relative mx-auto max-w-2xl text-balance pt-4 font-serif text-4xl font-semibold sm:text-5xl">
          Your story could be the next one we celebrate
        </h2>
        <Button asChild variant="gold" size="lg" className="relative mt-8 rounded-full px-8">
          <Link to="/discover">
            Start discovering <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedSingles />
      <Churches />
      <CelebrationsStrip />
      <FinalCta />
    </>
  );
}
