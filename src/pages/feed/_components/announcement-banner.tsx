import { format, formatDistanceToNowStrict, isPast, parseISO } from "date-fns";
import { CalendarHeart, Gem, MapPin } from "lucide-react";
import type { Announcement, PostKind } from "@/lib/feed-data.ts";

// The gold ribbon shown on wedding and engagement posts
export default function AnnouncementBanner({
  kind,
  announcement,
}: {
  kind: Exclude<PostKind, "post">;
  announcement: Announcement;
}) {
  const date = parseISO(announcement.date);
  const past = isPast(date);
  const Icon = kind === "wedding" ? CalendarHeart : Gem;
  const when =
    kind === "wedding"
      ? past
        ? `Married ${format(date, "d MMMM yyyy")}`
        : `Wedding on ${format(date, "EEEE, d MMMM yyyy")}`
      : past
        ? `Engaged ${formatDistanceToNowStrict(date, { addSuffix: true })}`
        : `Wedding planned for ${format(date, "MMMM yyyy")}`;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#3b0f6e] via-[#2a0b4d] to-[#1a0b2e] p-4 text-white">
      <div className="pointer-events-none absolute -right-6 -top-8 size-28 rounded-full bg-[#D4A93C]/30 blur-2xl" />
      <div className="relative flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#D4A93C] text-[#1a1024]">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-serif text-xl font-semibold leading-tight">{when}</p>
          {announcement.venue && (
            <p className="flex items-center gap-1 text-xs text-white/75">
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">{announcement.venue}</span>
            </p>
          )}
        </div>
        {!past && kind === "wedding" && (
          <span className="ml-auto shrink-0 rounded-full border border-[#E8C76A]/50 px-3 py-1 text-xs font-semibold text-[#E8C76A]">
            in {formatDistanceToNowStrict(date)}
          </span>
        )}
      </div>
    </div>
  );
}
