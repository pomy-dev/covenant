import { toast } from "sonner";

export const NAV_ITEMS = [
  { label: "Discover", to: "/discover", ready: true },
  { label: "Feed", to: "/feed", ready: true },
  { label: "Messages", to: "/messages", ready: true },
  { label: "Events", to: "/events", ready: true },
] as const;

export const comingSoon = () => toast("Coming soon in a future milestone!");
