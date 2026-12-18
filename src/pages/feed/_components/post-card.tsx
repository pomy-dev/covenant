import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatDistanceToNowStrict, parseISO } from "date-fns";
import { Heart, MessageCircle, Send, Share2, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Authenticated, Unauthenticated } from "convex/react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { SignInButton } from "@/components/ui/signin.tsx";
import { KIND_META, type Author } from "@/lib/feed-data.ts";
import { type FeedPost, feedActions } from "@/hooks/use-feed.ts";
import { cn } from "@/lib/utils.ts";
import AuthorChip from "./author-chip.tsx";
import AnnouncementBanner from "./announcement-banner.tsx";

const timeAgo = (iso: string) => formatDistanceToNowStrict(parseISO(iso), { addSuffix: true });

export default function PostCard({ post, me, index }: { post: FeedPost; me: Author; index: number }) {
  const [showComments, setShowComments] = useState(post.comments.length > 0 && post.kind !== "post");
  const [draft, setDraft] = useState("");
  const special = post.kind !== "post";

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/feed#${post.id}`);
      toast.success("Link copied. Share the good news!");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    feedActions.addComment(post.id, me, text);
    setDraft("");
    setShowComments(true);
  };

  return (
    <motion.article
      id={post.id}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.05, duration: 0.45, ease: "easeOut" }}
      className={cn(
        "overflow-hidden rounded-3xl border bg-card",
        special && "border-accent/60 shadow-[0_20px_50px_-30px] shadow-primary/50",
      )}
    >
      <div className="flex items-start justify-between gap-3 p-5 pb-3">
        <AuthorChip author={post.author} meta={timeAgo(post.createdAt)} />
        {special ? (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            <Sparkles className="size-3.5" />
            {KIND_META[post.kind].badge}
          </span>
        ) : (
          post.mine && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Delete post"
              onClick={() => feedActions.deletePost(post.id)}
            >
              <Trash2 />
            </Button>
          )
        )}
      </div>

      <div className="space-y-4 px-5 pb-4">
        {special && post.announcement && post.kind !== "post" && (
          <AnnouncementBanner kind={post.kind} announcement={post.announcement} />
        )}
        <p className={cn("whitespace-pre-line leading-relaxed", special && "font-serif text-xl")}>{post.text}</p>
      </div>

      {post.image && (
        <div className="relative">
          <img src={post.image} alt="" className="max-h-[520px] w-full object-cover" />
        </div>
      )}

      <div className="flex items-center justify-between px-5 py-2 text-xs text-muted-foreground">
        <span>{post.likes + (post.liked ? 1 : 0)} likes</span>
        <span>
          {post.comments.length} comments · {post.shares} shares
        </span>
      </div>
      <div className="grid grid-cols-3 border-t px-2 py-1">
        <Button
          variant="ghost"
          onClick={() => feedActions.toggleLike(post.id)}
          className={cn(post.liked && "text-primary")}
        >
          <motion.span key={String(post.liked)} initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
            <Heart className={cn(post.liked && "fill-current")} />
          </motion.span>
          {special ? "Celebrate" : "Like"}
        </Button>
        <Button variant="ghost" onClick={() => setShowComments((v) => !v)}>
          <MessageCircle /> Comment
        </Button>
        <Button variant="ghost" onClick={share}>
          <Share2 /> Share
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t bg-secondary/40"
          >
            <div className="space-y-4 p-5">
              {post.comments.length === 0 && (
                <p className="text-sm text-muted-foreground">Be the first to leave a blessing.</p>
              )}
              {post.comments.map((c) => (
                <div key={c.id} className="space-y-1.5">
                  <AuthorChip author={c.author} meta={timeAgo(c.createdAt)} size="sm" />
                  <p className="pl-11 text-sm">{c.text}</p>
                </div>
              ))}
              <Authenticated>
                <form onSubmit={submit} className="flex gap-2">
                  <Input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a comment or blessing..."
                    className="rounded-full bg-background"
                  />
                  <Button type="submit" size="icon" className="shrink-0 rounded-full" aria-label="Send">
                    <Send />
                  </Button>
                </form>
              </Authenticated>
              <Unauthenticated>
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-background p-3 text-sm">
                  <span className="text-muted-foreground">Sign in to comment</span>
                  <SignInButton size="sm" variant="gold" />
                </div>
              </Unauthenticated>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
