import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Gem, ImagePlus, PenLine, CalendarHeart, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import { type Author, type PostKind, KIND_META } from "@/lib/feed-data.ts";
import { feedActions } from "@/hooks/use-feed.ts";
import { cn } from "@/lib/utils.ts";

const KINDS: { id: PostKind; icon: typeof PenLine; hint: string }[] = [
  { id: "post", icon: PenLine, hint: "Share what God is doing in your life..." },
  { id: "engagement", icon: Gem, hint: "Tell the church family your good news..." },
  { id: "wedding", icon: CalendarHeart, hint: "Invite everyone to celebrate your wedding..." },
];

// Demo photos so visitors can attach an image without uploading
const DEMO_PHOTOS = [
  "https://images.unsplash.com/photo-1522033467113-b8db23657b96?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1734014797641-8b3c003b4277?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1622598453695-4fbaf151aadc?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1588814096146-e7c56156f9f8?auto=format&fit=crop&w=1200&q=80",
];

export default function Composer({ me }: { me: Author }) {
  const [kind, setKind] = useState<PostKind>("post");
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [partner, setPartner] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [pickPhoto, setPickPhoto] = useState(false);
  const special = kind !== "post";
  const hint = KINDS.find((k) => k.id === kind)?.hint;

  const reset = () => {
    setText("");
    setImage(null);
    setPartner("");
    setDate("");
    setVenue("");
    setKind("post");
    setPickPhoto(false);
  };

  const publish = () => {
    if (!text.trim()) return toast.error("Please write something first");
    if (special && (!partner.trim() || !date)) return toast.error("Add your partner's name and the date");
    feedActions.addPost({
      kind,
      author: me,
      text: text.trim(),
      image: image ?? undefined,
      announcement: special ? { partnerName: partner.trim(), date, venue: venue.trim() || undefined } : undefined,
    });
    toast.success(special ? "Your announcement is live. Congratulations!" : "Posted to the feed");
    reset();
  };

  return (
    <div className="rounded-3xl border bg-card p-5">
      <div className="flex gap-3">
        <Avatar className="size-11 ring-2 ring-accent/60">
          <AvatarImage src={me.photo} />
          <AvatarFallback className="bg-primary text-primary-foreground">{me.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={hint}
          className="min-h-20 resize-none rounded-2xl border-none bg-secondary/60 text-base shadow-none"
        />
      </div>

      <AnimatePresence initial={false}>
        {special && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="grid gap-3 pt-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Partner's name</Label>
                <Input value={partner} onChange={(e) => setPartner(e.target.value)} placeholder="Grace Mensah" />
              </div>
              <div className="space-y-1.5">
                <Label>{kind === "wedding" ? "Wedding date" : "Engagement date"}</Label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Venue (optional)</Label>
                <Input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Grace Cathedral, Lagos" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {image && (
        <div className="relative pt-4">
          <img src={image} alt="" className="h-48 w-full rounded-2xl object-cover" />
          <button
            onClick={() => setImage(null)}
            aria-label="Remove photo"
            className="absolute right-2 top-6 cursor-pointer rounded-full bg-black/60 p-1.5 text-white"
          >
            <X className="size-4" />
          </button>
        </div>
      )}
      {pickPhoto && !image && (
        <div className="grid grid-cols-4 gap-2 pt-4">
          {DEMO_PHOTOS.map((p) => (
            <button key={p} onClick={() => setImage(p)} className="cursor-pointer overflow-hidden rounded-xl">
              <img src={p} alt="" className="aspect-square w-full object-cover transition-transform hover:scale-105" />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => (
            <button
              key={k.id}
              onClick={() => setKind(k.id)}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                kind === k.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-secondary",
              )}
            >
              <k.icon className="size-3.5" />
              {KIND_META[k.id].label}
            </button>
          ))}
          <button
            onClick={() => setPickPhoto((v) => !v)}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium hover:bg-secondary"
          >
            <ImagePlus className="size-3.5" /> Photo
          </button>
        </div>
        <Button onClick={publish} variant={special ? "gold" : "default"} className="rounded-full px-6">
          {special ? "Announce" : "Post"}
        </Button>
      </div>
    </div>
  );
}
