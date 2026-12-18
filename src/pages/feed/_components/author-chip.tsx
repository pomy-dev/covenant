import { Link } from "react-router-dom";
import type { Author } from "@/lib/feed-data.ts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import { cn } from "@/lib/utils.ts";

export default function AuthorChip({
  author,
  meta,
  size = "md",
}: {
  author: Author;
  meta?: string;
  size?: "sm" | "md";
}) {
  const initials = author.name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  const name = (
    <span className={cn("font-semibold", size === "sm" ? "text-sm" : "text-[15px]")}>{author.name}</span>
  );
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar className={cn("ring-2 ring-accent/60", size === "sm" ? "size-8" : "size-11")}>
        <AvatarImage src={author.photo} className="object-cover" />
        <AvatarFallback className="bg-primary text-xs text-primary-foreground">{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 leading-tight">
        {author.memberId ? (
          <Link to={`/members/${author.memberId}`} className="cursor-pointer hover:underline">
            {name}
          </Link>
        ) : (
          name
        )}
        <p className="truncate text-xs text-muted-foreground">
          {author.subtitle}
          {meta ? ` · ${meta}` : ""}
        </p>
      </div>
    </div>
  );
}
