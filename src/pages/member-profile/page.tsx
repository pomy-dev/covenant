import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CalendarDays,
  Church,
  Heart,
  MapPin,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import Ornament from "@/components/ornament.tsx";
import MemberCard from "@/components/member-card.tsx";
import { MEMBERS, getChurch, getMember } from "@/lib/sample-data.ts";
import { useLikes } from "@/hooks/use-likes.ts";
import { comingSoon } from "@/lib/nav.ts";
import { cn } from "@/lib/utils.ts";
import NotFound from "../NotFound.tsx";

export default function MemberProfilePage() {
  const { id = "" } = useParams();
  const member = getMember(id);
  const { isLiked, toggle } = useLikes();
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!member) return <NotFound />;
  const church = getChurch(member.churchId);
  const liked = isLiked(member.id);
  const others = MEMBERS.filter((m) => m.id !== member.id && m.gender === member.gender).slice(0, 4);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Profile link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const facts = [
    { icon: Church, label: "Church", value: church?.name ?? "" },
    { icon: Sparkles, label: "Serves as", value: member.role },
    { icon: Briefcase, label: "Profession", value: member.occupation },
    { icon: MapPin, label: "City", value: member.city },
    { icon: CalendarDays, label: "Member since", value: member.memberSince },
  ];

  return (
    <div>
      {/* Cover */}
      <div className="relative h-56 overflow-hidden sm:h-72">
        <img src={member.cover} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a0b4d]/60 via-[#2a0b4d]/50 to-background" />
        <Link
          to="/discover"
          className="absolute left-4 top-4 flex cursor-pointer items-center gap-1 rounded-full bg-black/40 px-3 py-1.5 text-sm text-white backdrop-blur hover:bg-black/60"
        >
          <ArrowLeft className="size-4" /> Discover
        </Link>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="-mt-24 flex flex-col gap-6 sm:-mt-28 md:flex-row md:items-end">
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={member.photo}
            alt={member.name}
            className="relative size-40 rounded-full object-cover ring-4 ring-accent ring-offset-4 ring-offset-background sm:size-48"
          />
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
                {member.name}, {member.age}
              </h1>
              <Badge className="bg-accent text-accent-foreground">{member.readiness}</Badge>
            </div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
              <span className="flex items-center gap-1 font-medium text-primary">
                <Sparkles className="size-4" /> {member.role}
              </span>
              <span className="flex items-center gap-1">
                <Church className="size-4" /> {church?.name}, {church?.denomination}
              </span>
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => toggle(member.id)}
              variant={liked ? "gold" : "default"}
              className="rounded-full"
            >
              <Heart className={cn(liked && "fill-current")} /> {liked ? "Liked" : "Like"}
            </Button>
            <Button variant="secondary" className="rounded-full" onClick={comingSoon}>
              <MessageCircle /> Message
            </Button>
            <Button variant="secondary" size="icon" className="rounded-full" onClick={share} aria-label="Share">
              <Share2 />
            </Button>
          </div>
        </div>

        <div className="grid gap-8 py-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-10">
            <section className="space-y-3">
              <h2 className="font-serif text-3xl font-semibold">My story</h2>
              <p className="text-lg leading-relaxed text-foreground/85">{member.bio}</p>
            </section>

            <section className="rounded-3xl bg-gradient-to-br from-[#3b0f6e] to-[#1a0b2e] p-8 text-white">
              <BookOpen className="size-6 text-[#E8C76A]" />
              <p className="pt-3 font-serif text-3xl italic leading-snug">{`"${member.verse.text}"`}</p>
              <p className="pt-2 text-sm font-semibold tracking-wide text-[#E8C76A]">{member.verse.ref}</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-3xl font-semibold">Hoping to meet</h2>
              <p className="text-foreground/85">{member.lookingFor}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {member.values.map((v) => (
                  <span key={v} className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                    {v}
                  </span>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-3xl font-semibold">Gallery</h2>
              <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-3">
                {member.gallery.map((g, i) => (
                  <button
                    key={g.src + i}
                    onClick={() => setLightbox(i)}
                    className={cn(
                      "group relative cursor-pointer overflow-hidden rounded-2xl",
                      i === 0 && "row-span-2",
                    )}
                  >
                    <img
                      src={g.src}
                      alt={g.caption}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {g.caption}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border bg-card p-6">
              <h3 className="font-serif text-2xl font-semibold">About</h3>
              <dl className="space-y-4 pt-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <f.icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">{f.label}</dt>
                      <dd className="truncate font-medium">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-accent/50 bg-accent/10 p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" />
                <h3 className="font-serif text-2xl font-semibold">Church affirmations</h3>
              </div>
              <p className="pt-2 text-sm text-muted-foreground">
                {member.affirmations} pastors and members have vouched for {member.name.split(" ")[0]}'s
                character.
              </p>
              <p className="pt-4 font-serif text-5xl font-semibold text-primary">{member.affirmations}</p>
            </div>
            <div className="rounded-3xl border bg-card p-6">
              <h3 className="font-serif text-2xl font-semibold">Interests</h3>
              <div className="flex flex-wrap gap-2 pt-3">
                {member.interests.map((i) => (
                  <Badge key={i} variant="secondary">
                    {i}
                  </Badge>
                ))}
              </div>
              <p className="flex items-center gap-1 pt-4 text-sm text-muted-foreground">
                <Heart className="size-4 text-accent" /> {member.likes + (liked ? 1 : 0)} likes
              </p>
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <section className="space-y-6 pb-16">
            <Ornament />
            <h2 className="text-center font-serif text-3xl font-semibold">You might also like</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {others.map((m, i) => (
                <MemberCard key={m.id} member={m} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/90 p-6"
          >
            <button className="absolute right-4 top-4 cursor-pointer text-white" aria-label="Close">
              <X className="size-7" />
            </button>
            <motion.figure initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="max-w-3xl text-center">
              <img
                src={member.gallery[lightbox].src}
                alt={member.gallery[lightbox].caption}
                className="max-h-[80vh] rounded-2xl object-contain"
              />
              <figcaption className="pt-3 font-serif text-xl text-white">
                {member.gallery[lightbox].caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
