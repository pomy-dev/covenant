import { Link } from "react-router-dom";
import { cn } from "@/lib/utils.ts";

export default function BrandLogo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex cursor-pointer items-center gap-2", className)}>
      <span className="relative flex size-9 items-center justify-center">
        <span className="absolute left-0 size-6 rounded-full border-2 border-accent" />
        <span className="absolute right-0 size-6 rounded-full border-2 border-primary" />
      </span>
      <span className="font-serif text-2xl font-semibold tracking-wide">Covenant</span>
    </Link>
  );
}
