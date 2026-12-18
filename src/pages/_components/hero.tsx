import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Church, HeartHandshake, ShieldCheck, UserRoundPen } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import Ornament from "@/components/ornament.tsx";
import { HERO_ILLUSTRATION, MEMBERS } from "@/lib/sample-data.ts";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0f0a17] text-white">
      {/* Layered glows for depth */}
      <div className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full bg-[#5b21b6]/40 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 size-[480px] rounded-full bg-[#d4a93c]/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(232,199,106,0.12)_1px,transparent_0)] bg-[size:28px_28px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-[#E8C76A]/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C76A]"
          >
            <Church className="size-3.5" /> For church singles ready for marriage
          </motion.span>
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-balance font-serif text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            Meet your match within the{" "}
            <span className="bg-gradient-to-r from-[#F3DA8C] via-[#D4A93C] to-[#F3DA8C] bg-clip-text italic text-transparent">
              church family
            </span>
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-xl text-lg text-white/75"
          >
            Covenant helps marriage-minded believers be known, see who serves where, and connect
            with people their own church community can vouch for.
          </motion.p>
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-3"
          >
            <Button asChild variant="gold" size="lg" className="rounded-full px-7">
              <Link to="/discover">
                Discover singles <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="rounded-full border border-white/20 px-7 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to={`/members/${MEMBERS[0].id}`}>See a sample profile</Link>
            </Button>
          </motion.div>
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {MEMBERS.slice(0, 5).map((m) => (
                <img
                  key={m.id}
                  src={m.photo}
                  alt=""
                  className="size-10 rounded-full object-cover ring-2 ring-[#0f0a17]"
                />
              ))}
            </div>
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">2,400+ singles</span> from 5 churches
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] border border-[#E8C76A]/40" />
          <img
            src={HERO_ILLUSTRATION}
            alt="Illustration of a couple before a church arch"
            className="relative aspect-[3/4] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-2xl shadow-[#5b21b6]/40"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 bottom-16 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-[#1a1024] shadow-xl"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-[#5b21b6] text-white">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <p className="text-xs text-[#1a1024]/60">Affirmed by</p>
              <p className="text-sm font-semibold">Pastor Grace Eze</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-20 rounded-2xl bg-[#D4A93C] px-4 py-3 text-[#1a1024] shadow-xl"
          >
            <p className="font-serif text-2xl font-semibold leading-none">128</p>
            <p className="text-xs font-medium">weddings this year</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: UserRoundPen,
    title: "Create your profile",
    text: "Share your story, your church, the role you serve in and what you hope for in marriage.",
  },
  {
    icon: HeartHandshake,
    title: "Discover and like",
    text: "Browse singles by church, city and readiness. Like the profiles that speak to your heart.",
  },
  {
    icon: ShieldCheck,
    title: "Be affirmed by your church",
    text: "Pastors and fellow members vouch for your character, so every connection starts with trust.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <Ornament />
        <h2 className="text-balance font-serif text-4xl font-semibold sm:text-5xl">
          A courtship rooted in community
        </h2>
        <p className="text-muted-foreground">
          Built for people who want more than a match: they want a marriage their church family can
          celebrate.
        </p>
      </div>
      <div className="grid gap-6 pt-12 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="relative rounded-3xl border bg-card p-8"
          >
            <span className="absolute right-6 top-4 font-serif text-6xl font-semibold text-accent/30">
              {i + 1}
            </span>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <step.icon className="size-6" />
            </span>
            <h3 className="pt-6 font-serif text-2xl font-semibold">{step.title}</h3>
            <p className="pt-2 text-sm text-muted-foreground">{step.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
