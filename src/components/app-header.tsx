import { NavLink } from "react-router-dom";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { CalendarHeart, Compass, MessagesSquare, Newspaper } from "lucide-react";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import { useAuth } from "@/hooks/use-auth.ts";
import BrandLogo from "./brand-logo.tsx";
import { NAV_ITEMS, comingSoon } from "@/lib/nav.ts";
import { cn } from "@/lib/utils.ts";

const ICONS = [Compass, Newspaper, MessagesSquare, CalendarHeart];

function UserBadge() {
  const { user } = useAuth();
  const name = user?.profile.name ?? "Member";
  const avatar = user?.profile.avatar;
  return (
    <div className="flex items-center gap-2">
      <Avatar className="size-8 ring-2 ring-accent">
        <AvatarImage src={typeof avatar === "string" ? avatar : undefined} />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <SignInButton variant="ghost" size="sm" showIcon={false} signOutText="Sign out" />
    </div>
  );
}

export default function AppHeader() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <BrandLogo />
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) =>
              item.ready ? (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary",
                      isActive && "bg-primary text-primary-foreground hover:bg-primary",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ) : (
                <button
                  key={item.to}
                  onClick={comingSoon}
                  className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
                >
                  {item.label}
                </button>
              ),
            )}
          </nav>
          <div>
            <AuthLoading>
              <Skeleton className="h-8 w-24" />
            </AuthLoading>
            <Unauthenticated>
              <SignInButton variant="gold" size="sm" signInText="Join" />
            </Unauthenticated>
            <Authenticated>
              <UserBadge />
            </Authenticated>
          </div>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t bg-background/95 py-2 backdrop-blur md:hidden">
        {NAV_ITEMS.map((item, i) => {
          const Icon = ICONS[i];
          const content = (active: boolean) => (
            <span
              className={cn(
                "flex flex-col items-center gap-1 text-[11px] font-medium text-muted-foreground",
                active && "text-primary",
              )}
            >
              <Icon className="size-5" />
              {item.label}
            </span>
          );
          return item.ready ? (
            <NavLink key={item.to} to={item.to} className="cursor-pointer px-3">
              {({ isActive }) => content(isActive)}
            </NavLink>
          ) : (
            <button key={item.to} onClick={comingSoon} className="cursor-pointer px-3">
              {content(false)}
            </button>
          );
        })}
      </nav>
    </>
  );
}
