import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Church, Heart, MapPin, ShieldCheck } from "lucide-react";
import { type Member, getChurch } from "@/lib/sample-data.ts";
import { useLikes } from "@/hooks/use-likes.ts";
import { cn } from "@/lib/utils.ts";

export default function MemberCard({ member, index = 0 }: { member: Member; index?: number }) {
  const church = getChurch(member.churchId);
  const { isLiked, toggle } = useLikes();
  const liked = isLiked(member.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border"
    >
      <Link to={`/members/${member.id}`} className="block cursor-pointer">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={member.photo}
            alt={member.name}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-[#E8C76A] backdrop-blur">
            <ShieldCheck className="size-3.5" />
            {member.affirmations} affirmations
          </span>
          <div className="absolute inset-x-0 bottom-0 space-y-1 p-4 text-white">
            <h3 className="font-serif text-2xl font-semibold leading-tight">
              {member.name}, {member.age}
            </h3>
            <p className="text-sm font-medium text-[#E8C76A]">{member.role}</p>
            <p className="flex items-center gap-1 text-xs text-white/80">
              <Church className="size-3.5" />
              {church?.name}
            </p>
            <p className="flex items-center gap-1 text-xs text-white/70">
              <MapPin className="size-3.5" />
              {member.city}
            </p>
          </div>
        </div>
      </Link>
      <button
        aria-label={liked ? "Unlike" : "Like"}
        onClick={() => toggle(member.id)}
        className={cn(
          "absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-all hover:scale-110",
          liked && "bg-accent text-accent-foreground",
        )}
      >
        <motion.span key={String(liked)} initial={{ scale: 0.4 }} animate={{ scale: 1 }}>
          <Heart className={cn("size-5", liked && "fill-current")} />
        </motion.span>
      </button>
    </motion.div>
  );
}
