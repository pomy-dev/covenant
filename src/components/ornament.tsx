import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils.ts";

// Gold flourish used between sections and headings
export default function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 text-accent", className)}>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
      <Sparkles className="size-4" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
    </div>
  );
}
