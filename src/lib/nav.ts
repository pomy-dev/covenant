import { toast } from "sonner";

export const NAV_ITEMS = [
  { label: "Discover", to: "/discover", ready: true },
  { label: "Feed", to: "/feed", ready: true },
  { label: "Messages", to: "/messages", ready: false },
  { label: "Events", to: "/events", ready: false },
] as const;

export const comingSoon = () => toast("Coming soon in a future milestone!");
