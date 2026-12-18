import { useState } from "react";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { Newspaper } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty.tsx";
import { useAuth } from "@/hooks/use-auth.ts";
import { useFeed } from "@/hooks/use-feed.ts";
import type { Author, PostKind } from "@/lib/feed-data.ts";
import { cn } from "@/lib/utils.ts";
import Composer from "./_components/composer.tsx";
import PostCard from "./_components/post-card.tsx";
import CelebrationsPanel from "./_components/celebrations-panel.tsx";

const FILTERS: { id: "all" | PostKind; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "post", label: "Updates" },
  { id: "engagement", label: "Engagements" },
  { id: "wedding", label: "Weddings" },
];

function useMe(): Author {
  const { user } = useAuth();
  const avatar = user?.profile.avatar;
  return {
    name: user?.profile.name ?? "You",
    photo: typeof avatar === "string" ? avatar : undefined,
    subtitle: "Covenant member",
  };
}

export default function FeedPage() {
  const { posts } = useFeed();
  const me = useMe();
  const [filter, setFilter] = useState<"all" | PostKind>("all");
  const visible = filter === "all" ? posts : posts.filter((p) => p.kind === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="space-y-2 pb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Community</p>
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">The church family feed</h1>
        <p className="text-muted-foreground">Share testimonies, celebrate engagements and announce weddings.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-6 pb-10">
          <AuthLoading>
            <Skeleton className="h-36 w-full rounded-3xl" />
          </AuthLoading>
          <Authenticated>
            <Composer me={me} />
          </Authenticated>
          <Unauthenticated>
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-accent bg-accent/10 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-2xl font-semibold">Have good news to share?</p>
                <p className="text-sm text-muted-foreground">Sign in to post, comment and announce your engagement or wedding.</p>
              </div>
              <SignInButton variant="gold" className="rounded-full" />
            </div>
          </Unauthenticated>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  filter === f.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-secondary",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <Empty className="py-16">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Newspaper />
                </EmptyMedia>
                <EmptyTitle>Nothing here yet</EmptyTitle>
                <EmptyDescription>Try a different filter.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            visible.map((p, i) => <PostCard key={p.id} post={p} me={me} index={i} />)
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <CelebrationsPanel posts={posts} />
          </div>
        </aside>
      </div>
    </div>
  );
}
