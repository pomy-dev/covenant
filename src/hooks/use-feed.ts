import { useSyncExternalStore } from "react";
import { type Author, type Comment, type Post, SAMPLE_POSTS } from "@/lib/feed-data.ts";

// Demo-only feed state kept in the browser: new posts, likes and comments the visitor adds.
const KEY = "covenant-feed";

type FeedState = {
  posts: Post[];
  likedIds: string[];
  extraComments: Record<string, Comment[]>;
};

const EMPTY: FeedState = { posts: [], likedIds: [], extraComments: {} };

function isFeedState(v: unknown): v is FeedState {
  return (
    typeof v === "object" &&
    v !== null &&
    Array.isArray((v as FeedState).posts) &&
    Array.isArray((v as FeedState).likedIds) &&
    typeof (v as FeedState).extraComments === "object"
  );
}

function load(): FeedState {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return isFeedState(parsed) ? parsed : EMPTY;
  } catch {
    return EMPTY;
  }
}

let state = load();
const listeners = new Set<() => void>();

function set(next: FeedState) {
  state = next;
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const feedActions = {
  addPost: (post: Omit<Post, "id" | "createdAt" | "likes" | "shares" | "comments">) =>
    set({
      ...state,
      posts: [{ ...post, id: newId(), createdAt: new Date().toISOString(), likes: 0, shares: 0, comments: [] }, ...state.posts],
    }),
  toggleLike: (id: string) =>
    set({
      ...state,
      likedIds: state.likedIds.includes(id) ? state.likedIds.filter((x) => x !== id) : [...state.likedIds, id],
    }),
  addComment: (postId: string, author: Author, text: string) =>
    set({
      ...state,
      extraComments: {
        ...state.extraComments,
        [postId]: [
          ...(state.extraComments[postId] ?? []),
          { id: newId(), author, text, createdAt: new Date().toISOString() },
        ],
      },
    }),
  deletePost: (id: string) => set({ ...state, posts: state.posts.filter((p) => p.id !== id) }),
};

export function useFeed() {
  const s = useSyncExternalStore(subscribe, () => state);
  const all = [...s.posts, ...SAMPLE_POSTS].map((p) => ({
    ...p,
    comments: [...p.comments, ...(s.extraComments[p.id] ?? [])],
    liked: s.likedIds.includes(p.id),
    mine: s.posts.some((x) => x.id === p.id),
  }));
  return { posts: all };
}

export type FeedPost = ReturnType<typeof useFeed>["posts"][number];
