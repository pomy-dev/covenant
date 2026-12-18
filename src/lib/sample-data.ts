// Demo data used to showcase the platform. Replace with real data as features go live.

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export type Church = {
  id: string;
  name: string;
  denomination: string;
  city: string;
  members: number;
};

export type Member = {
  id: string;
  name: string;
  age: number;
  gender: "female" | "male";
  city: string;
  churchId: string;
  role: string;
  occupation: string;
  photo: string;
  cover: string;
  bio: string;
  lookingFor: string;
  values: string[];
  interests: string[];
  verse: { text: string; ref: string };
  gallery: { src: string; caption: string }[];
  affirmations: number;
  likes: number;
  memberSince: string;
  readiness: "Ready this year" | "Within 2 years" | "Seeking courtship";
};

export const CHURCHES: Church[] = [
  { id: "grace", name: "Grace Cathedral", denomination: "Anglican", city: "Lagos", members: 4200 },
  { id: "living-word", name: "Living Word Assembly", denomination: "Pentecostal", city: "Nairobi", members: 2600 },
  { id: "zion", name: "Mount Zion Chapel", denomination: "Baptist", city: "Accra", members: 1800 },
  { id: "redeemed", name: "Redeemed Family Church", denomination: "Evangelical", city: "Johannesburg", members: 3100 },
  { id: "st-pauls", name: "St. Paul's Parish", denomination: "Catholic", city: "Kampala", members: 5400 },
];

const CHURCH_PHOTOS = [
  img("1663321231228-2625873fbdcd"),
  img("1699830506478-af7b3f5e6cc9"),
  img("1761393971608-4aff0c24bf54"),
  img("1512766411668-e305741fcb8b"),
  img("1636562705007-67a52b138df8"),
];

export const MEMBERS: Member[] = [
  {
    id: "amara-okafor",
    name: "Amara Okafor",
    age: 28,
    gender: "female",
    city: "Lagos",
    churchId: "grace",
    role: "Choir Lead Soprano",
    occupation: "Pediatric Nurse",
    photo: img("1508002366005-75a695ee2d17"),
    cover: CHURCH_PHOTOS[0],
    bio: "I sing on Sunday mornings and care for little ones the rest of the week. My faith shapes how I serve, how I love, and how I hope to build a home one day.",
    lookingFor: "A God-fearing man who leads with humility, laughs easily and loves serving others.",
    values: ["Prayer first", "Family", "Generosity", "Honesty"],
    interests: ["Gospel music", "Baking", "Hiking", "Missions"],
    verse: { text: "Love is patient, love is kind.", ref: "1 Corinthians 13:4" },
    gallery: [
      { src: img("1505421031134-e57263cae630"), caption: "Sunday best" },
      { src: CHURCH_PHOTOS[0], caption: "Our choir's home" },
      { src: img("1593857708281-79720547b0c4"), caption: "Mission trip, Enugu" },
      { src: img("1607892996263-491f791600c0"), caption: "Joy comes in the morning" },
    ],
    affirmations: 6,
    likes: 142,
    memberSince: "March 2026",
    readiness: "Ready this year",
  },
  {
    id: "daniel-mensah",
    name: "Daniel Mensah",
    age: 31,
    gender: "male",
    city: "Accra",
    churchId: "zion",
    role: "Youth Pastor",
    occupation: "Civil Engineer",
    photo: img("1776781205743-33b4c1106adc"),
    cover: CHURCH_PHOTOS[1],
    bio: "Engineer by profession, youth pastor by calling. I build bridges on weekdays and help young people build their faith on weekends.",
    lookingFor: "A woman of prayer with a kind heart who dreams of a home full of worship and laughter.",
    values: ["Servant leadership", "Integrity", "Family", "Purpose"],
    interests: ["Football", "Teaching", "Travel", "Bible study"],
    verse: { text: "As for me and my house, we will serve the Lord.", ref: "Joshua 24:15" },
    gallery: [
      { src: img("1619950514689-96f890058677"), caption: "Wedding usher duty" },
      { src: CHURCH_PHOTOS[1], caption: "Mount Zion on a quiet morning" },
      { src: img("1629119025912-2bcd014a950e"), caption: "Youth retreat" },
    ],
    affirmations: 9,
    likes: 188,
    memberSince: "January 2026",
    readiness: "Ready this year",
  },
  {
    id: "zawadi-kamau",
    name: "Zawadi Kamau",
    age: 26,
    gender: "female",
    city: "Nairobi",
    churchId: "living-word",
    role: "Sunday School Teacher",
    occupation: "Software Developer",
    photo: img("1743871698163-a2e470d8eac7"),
    cover: CHURCH_PHOTOS[2],
    bio: "I write code, teach seven-year-olds about Noah's ark and never say no to chai with friends. Seeking a partner to grow with in faith and purpose.",
    lookingFor: "Someone patient, curious and rooted in the Word.",
    values: ["Faithfulness", "Learning", "Kindness", "Community"],
    interests: ["Tech", "Reading", "Gardening", "Kids ministry"],
    verse: { text: "Two are better than one.", ref: "Ecclesiastes 4:9" },
    gallery: [
      { src: img("1739300293361-d1b503281902"), caption: "Saturday sunshine" },
      { src: CHURCH_PHOTOS[2], caption: "Living Word sanctuary" },
      { src: img("1655851632167-282f0c80a360"), caption: "Sister's engagement" },
    ],
    affirmations: 4,
    likes: 97,
    memberSince: "June 2026",
    readiness: "Within 2 years",
  },
  {
    id: "samuel-adeyemi",
    name: "Samuel Adeyemi",
    age: 33,
    gender: "male",
    city: "Lagos",
    churchId: "grace",
    role: "Head Usher",
    occupation: "Chartered Accountant",
    photo: img("1775036423024-a9aaea2a6254"),
    cover: CHURCH_PHOTOS[3],
    bio: "First to arrive, last to leave. I love welcoming people at the door, and I hope to welcome someone special into my life.",
    lookingFor: "A joyful woman who values family, faith and good conversation.",
    values: ["Hospitality", "Stewardship", "Loyalty", "Prayer"],
    interests: ["Cooking", "Chess", "Afrobeat gospel", "Mentoring"],
    verse: { text: "He who finds a wife finds a good thing.", ref: "Proverbs 18:22" },
    gallery: [
      { src: img("1619950498711-c2d22c4c3cb7"), caption: "Ushers' anniversary" },
      { src: CHURCH_PHOTOS[3], caption: "Grace Cathedral ceiling" },
    ],
    affirmations: 7,
    likes: 121,
    memberSince: "February 2026",
    readiness: "Seeking courtship",
  },
  {
    id: "naledi-dlamini",
    name: "Naledi Dlamini",
    age: 29,
    gender: "female",
    city: "Johannesburg",
    churchId: "redeemed",
    role: "Worship Team Keyboardist",
    occupation: "Architect",
    photo: img("1783013950461-e8a6678dda95"),
    cover: CHURCH_PHOTOS[4],
    bio: "I design homes for a living and pray for the one I'll build with someone. Music is how I worship, and silence is how I listen.",
    lookingFor: "A man after God's heart who is gentle, driven and ready to commit.",
    values: ["Worship", "Creativity", "Commitment", "Peace"],
    interests: ["Piano", "Design", "Road trips", "Coffee"],
    verse: { text: "Delight yourself in the Lord.", ref: "Psalm 37:4" },
    gallery: [
      { src: img("1793149456815-665e634cb765"), caption: "Portrait day" },
      { src: CHURCH_PHOTOS[4], caption: "Redeemed Family worship night" },
      { src: img("1709541658608-dfe38af68925"), caption: "Stained glass study" },
    ],
    affirmations: 5,
    likes: 133,
    memberSince: "April 2026",
    readiness: "Ready this year",
  },
  {
    id: "joseph-ssempa",
    name: "Joseph Ssempa",
    age: 30,
    gender: "male",
    city: "Kampala",
    churchId: "st-pauls",
    role: "Altar Server Coordinator",
    occupation: "Medical Doctor",
    photo: img("1792793534599-3051c3e81bf5"),
    cover: CHURCH_PHOTOS[0],
    bio: "Doctor, brother of four and coordinator of our altar servers. I believe a good marriage is built on prayer, patience and lots of laughter.",
    lookingFor: "A faithful, compassionate woman who loves family as much as I do.",
    values: ["Compassion", "Faith", "Discipline", "Family"],
    interests: ["Running", "Medicine missions", "Choral music", "Farming"],
    verse: { text: "Above all, love each other deeply.", ref: "1 Peter 4:8" },
    gallery: [
      { src: img("1664039957602-314a85d60f46"), caption: "Graduation day" },
      { src: img("1697206897349-f782a7f1ae01"), caption: "Quiet reflection" },
    ],
    affirmations: 8,
    likes: 156,
    memberSince: "May 2026",
    readiness: "Within 2 years",
  },
  {
    id: "esther-boateng",
    name: "Esther Boateng",
    age: 27,
    gender: "female",
    city: "Accra",
    churchId: "zion",
    role: "Women's Fellowship Secretary",
    occupation: "Lawyer",
    photo: img("1505421031134-e57263cae630"),
    cover: CHURCH_PHOTOS[1],
    bio: "Advocate in court and in prayer. I love long walks, deep conversations and Sunday jollof with family.",
    lookingFor: "A grounded man of faith with vision and a servant's heart.",
    values: ["Justice", "Faith", "Respect", "Joy"],
    interests: ["Debate", "Cooking", "Dance", "Volunteering"],
    verse: { text: "She is clothed with strength and dignity.", ref: "Proverbs 31:25" },
    gallery: [
      { src: img("1607892996263-491f791600c0"), caption: "Laughing with friends" },
      { src: CHURCH_PHOTOS[1], caption: "Women's conference" },
    ],
    affirmations: 3,
    likes: 88,
    memberSince: "August 2026",
    readiness: "Seeking courtship",
  },
  {
    id: "michael-otieno",
    name: "Michael Otieno",
    age: 32,
    gender: "male",
    city: "Nairobi",
    churchId: "living-word",
    role: "Media Team Director",
    occupation: "Filmmaker",
    photo: img("1769636929231-3cd7f853d038"),
    cover: CHURCH_PHOTOS[2],
    bio: "I tell stories through a lens, and the best story I know is grace. I run our church's livestream and dream of a home where faith is lived out loud.",
    lookingFor: "A creative, prayerful woman who is ready to build something beautiful together.",
    values: ["Creativity", "Faith", "Adventure", "Honesty"],
    interests: ["Film", "Photography", "Safari trips", "Worship"],
    verse: { text: "Every good and perfect gift is from above.", ref: "James 1:17" },
    gallery: [
      { src: img("1609048647061-76d541aba9f6"), caption: "Behind the camera" },
      { src: img("1706109576976-361ba78dcb56"), caption: "Location scouting" },
      { src: CHURCH_PHOTOS[2], caption: "Livestream setup" },
    ],
    affirmations: 5,
    likes: 109,
    memberSince: "July 2026",
    readiness: "Ready this year",
  },
];

export const getChurch = (id: string) => CHURCHES.find((c) => c.id === id);
export const getMember = (id: string) => MEMBERS.find((m) => m.id === id);

export const HERO_ILLUSTRATION =
  "https://hercules-cdn.com/cdn-cgi/image/w=1200,quality=85,fit=scale-down,format=auto/file_BDauQZQ8Ui3MaIh4sSbUBAso";
