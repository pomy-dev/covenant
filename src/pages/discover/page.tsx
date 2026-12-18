import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty.tsx";
import MemberCard from "@/components/member-card.tsx";
import { CHURCHES, MEMBERS } from "@/lib/sample-data.ts";
import { useLikes } from "@/hooks/use-likes.ts";
import { cn } from "@/lib/utils.ts";

const GENDERS = [
  { id: "all", label: "Everyone" },
  { id: "female", label: "Sisters" },
  { id: "male", label: "Brothers" },
] as const;

type GenderFilter = (typeof GENDERS)[number]["id"];

export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const [church, setChurch] = useState("all");
  const [gender, setGender] = useState<GenderFilter>("all");
  const [likedOnly, setLikedOnly] = useState(false);
  const { isLiked } = useLikes();

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MEMBERS.filter(
      (m) =>
        (church === "all" || m.churchId === church) &&
        (gender === "all" || m.gender === gender) &&
        (!likedOnly || isLiked(m.id)) &&
        (!q || [m.name, m.city, m.role, m.occupation].some((f) => f.toLowerCase().includes(q))),
    );
  }, [search, church, gender, likedOnly, isLiked]);

  const reset = () => {
    setSearch("");
    setChurch("all");
    setGender("all");
    setLikedOnly(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Discover</p>
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Singles in the family</h1>
        <p className="text-muted-foreground">
          Every profile shows the church they attend and how they serve.
        </p>
      </div>

      <div className="flex flex-col gap-3 pt-8 lg:flex-row lg:items-center">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, city, role or profession"
          className="h-11 rounded-full lg:max-w-sm"
        />
        <Select value={church} onValueChange={setChurch}>
          <SelectTrigger className="h-11 w-full rounded-full lg:w-60">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All churches</SelectItem>
            {CHURCHES.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex flex-wrap gap-2">
          {GENDERS.map((g) => (
            <button
              key={g.id}
              onClick={() => setGender(g.id)}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                gender === g.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-secondary",
              )}
            >
              {g.label}
            </button>
          ))}
          <button
            onClick={() => setLikedOnly((v) => !v)}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              likedOnly ? "border-accent bg-accent text-accent-foreground" : "hover:bg-secondary",
            )}
          >
            Liked
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <Empty className="py-20">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>No one matches yet</EmptyTitle>
            <EmptyDescription>Try a different church or clear your filters.</EmptyDescription>
          </EmptyHeader>
          <Button size="sm" onClick={reset}>
            Clear filters
          </Button>
        </Empty>
      ) : (
        <div className="grid grid-cols-2 gap-4 pt-8 pb-10 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {results.map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
