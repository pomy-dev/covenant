// Demo feed content. Times are relative so the feed always looks fresh.
import { MEMBERS, getChurch } from "./sample-data.ts";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export type PostKind = "post" | "engagement" | "wedding";

export type Author = {
  name: string;
  photo?: string;
  subtitle: string;
  memberId?: string;
};

export type Comment = {
  id: string;
  author: Author;
  text: string;
  createdAt: string;
};

export type Announcement = {
  partnerName: string;
  date: string; // YYYY-MM-DD
  venue?: string;
};

export type Post = {
  id: string;
  kind: PostKind;
  author: Author;
  text: string;
  image?: string;
  createdAt: string;
  likes: number;
  shares: number;
  comments: Comment[];
  announcement?: Announcement;
};

export const KIND_META: Record<PostKind, { label: string; badge: string }> = {
  post: { label: "Update", badge: "Update" },
  engagement: { label: "Engagement", badge: "We said yes" },
  wedding: { label: "Wedding", badge: "Wedding announcement" },
};

const ago = (hours: number) => new Date(Date.now() - hours * 3600_000).toISOString();

const daysFromNow = (days: number) => {
  const d = new Date(Date.now() + days * 86400_000);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

const memberAuthor = (id: string): Author => {
  const m = MEMBERS.find((x) => x.id === id);
  if (!m) return { name: "Member", subtitle: "" };
  return {
    name: m.name,
    photo: m.photo,
    subtitle: `${m.role} · ${getChurch(m.churchId)?.name ?? ""}`,
    memberId: m.id,
  };
};

const person = (name: string, subtitle: string, photo?: string): Author => ({ name, subtitle, photo });

const PASTOR_GRACE = person("Pastor Grace Eze", "Senior Pastor · Grace Cathedral", img("1698323792121-e8a8843e736b", 200));
const MAMA_RUTH = person("Mama Ruth Achieng", "Marriage Counsellor · Living Word Assembly");
const KOFI = person("Kofi & Abena Asante", "Married 2025 · Mount Zion Chapel", img("1665258608444-54f857b2ed8c", 200));

export const SAMPLE_POSTS: Post[] = [
  {
    id: "p1",
    kind: "wedding",
    author: person("Tunde & Ifeoma Bello", "Grace Cathedral", img("1735655182684-9cf267610c8a", 200)),
    text: "By God's grace, we are getting married! Two years ago we met at the Grace Cathedral singles' retreat. Pastor Grace affirmed us both, and here we are. Come celebrate with us.",
    image: img("1735655182684-9cf267610c8a"),
    createdAt: ago(3),
    likes: 412,
    shares: 58,
    announcement: { partnerName: "Ifeoma Nwosu", date: daysFromNow(23), venue: "Grace Cathedral, Lagos" },
    comments: [
      { id: "c1", author: PASTOR_GRACE, text: "It will be my joy to officiate. God bless this union!", createdAt: ago(2) },
      { id: "c2", author: memberAuthor("amara-okafor"), text: "The choir is ready! So happy for you both.", createdAt: ago(1) },
    ],
  },
  {
    id: "p2",
    kind: "post",
    author: memberAuthor("daniel-mensah"),
    text: "Youth service today was powerful. 40 young people gave their lives to Christ. Grateful to serve at Mount Zion. Who's joining us for the evening prayer walk?",
    image: img("1579975096649-e773152b04cb"),
    createdAt: ago(5),
    likes: 186,
    shares: 12,
    comments: [
      { id: "c3", author: memberAuthor("esther-boateng"), text: "I'll be there with the women's fellowship!", createdAt: ago(4) },
    ],
  },
  {
    id: "p3",
    kind: "engagement",
    author: person("Brian & Wanjiru Mwangi", "Living Word Assembly", img("1542286777-b6499aa99a0a", 200)),
    text: "She said YES! We connected here on Covenant, prayed for six months and our families have blessed us. To God be the glory.",
    image: img("1542286777-b6499aa99a0a"),
    createdAt: ago(9),
    likes: 538,
    shares: 74,
    announcement: { partnerName: "Wanjiru Kariuki", date: daysFromNow(-4) },
    comments: [
      { id: "c4", author: MAMA_RUTH, text: "I remember your first counselling session. Look at God!", createdAt: ago(8) },
      { id: "c5", author: memberAuthor("zawadi-kamau"), text: "Crying happy tears. Congratulations!", createdAt: ago(7) },
      { id: "c6", author: memberAuthor("michael-otieno"), text: "Already booked to film the wedding, brother.", createdAt: ago(6) },
    ],
  },
  {
    id: "p4",
    kind: "post",
    author: memberAuthor("naledi-dlamini"),
    text: "Worship night rehearsal at Redeemed Family. New song dropping this Sunday: 'Covenant Keeper'. Come early and sing with us.",
    image: img("1720186576697-24c1496a07e1"),
    createdAt: ago(20),
    likes: 143,
    shares: 21,
    comments: [],
  },
  {
    id: "p5",
    kind: "wedding",
    author: KOFI,
    text: "One year married today! We met in the Mount Zion choir and were affirmed by our pastor here. Thank you, church family, for walking with us.",
    image: img("1767964894259-297c25f1dd16"),
    createdAt: ago(30),
    likes: 621,
    shares: 39,
    announcement: { partnerName: "Abena Owusu", date: daysFromNow(-365), venue: "Mount Zion Chapel, Accra" },
    comments: [
      { id: "c7", author: memberAuthor("esther-boateng"), text: "Happy anniversary to my favourite couple!", createdAt: ago(29) },
    ],
  },
  {
    id: "p6",
    kind: "post",
    author: memberAuthor("joseph-ssempa"),
    text: "Free medical camp after Mass this Sunday at St. Paul's. Bring your family, bring your neighbours. Healing for body and soul.",
    createdAt: ago(44),
    likes: 97,
    shares: 33,
    comments: [
      { id: "c8", author: memberAuthor("samuel-adeyemi"), text: "God bless your service, doctor.", createdAt: ago(40) },
    ],
  },
  {
    id: "p7",
    kind: "engagement",
    author: person("Thabo & Lerato Nkosi", "Redeemed Family Church", img("1529519195486-16945f0fb37f", 200)),
    text: "Engaged! Wedding date set for next year. Thank you to our pastors for counselling us and to everyone who prayed.",
    image: img("1529519195486-16945f0fb37f"),
    createdAt: ago(70),
    likes: 304,
    shares: 18,
    announcement: { partnerName: "Lerato Mokoena", date: daysFromNow(140), venue: "Redeemed Family Church, Johannesburg" },
    comments: [],
  },
];
