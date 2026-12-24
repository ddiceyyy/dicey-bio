// Edit this file to update everything on the site.
const asset = (p) => `${process.env.PUBLIC_URL}/assets/${p}`;

export const PROFILE = {
  name: "Dicey",
  age: 17,
  gender: "Male",
  pronouns: "He/Him",
  background:
    "https://customer-assets-gfyr7b9c.emergentagent.net/job_62444b49-3770-45f3-a9d4-8ad1d17b541b/artifacts/b9479b27b0ccaba1_image.jpeg",
};

export const ROBLOX = {
  username: "ddiceyyy",
  userId: 437301890,
  // Shown only if the live fetch fails.
  snapshot: {
    displayName: "dice",
    rap: 37534,
    value: 38950,
    limiteds: [
      { id: 2225761296, name: "Radioactive Beast Mode", rap: 37440, value: 38000, qty: 1 },
      { id: 4773569689, name: "Epic Egg", rap: 329, value: 329, qty: 1 },
      { id: 2528066922, name: "Catrin Dia de Muertos Mask", rap: 304, value: 304, qty: 2 },
    ],
  },
};

// Optional: your Cloudflare Worker URL (see scripts/rolimons-worker.js), e.g. "https://x.workers.dev/?url="
export const ROLIMONS_PROXY = "";

// Leave handle as "" to show "soon". Drop your username in and it goes live.
export const SOCIALS = [
  {
    id: "spotify",
    label: "Spotify",
    handle: "",
    icon: asset("spotify.svg"),
    action: "link",
    url: (h) => `https://open.spotify.com/user/${encodeURIComponent(h)}`,
  },
  { id: "discord", label: "Discord", handle: "._dicey._", icon: asset("discord.svg"), action: "copy" },
  {
    id: "xbox",
    label: "Xbox",
    handle: "ddiceyy",
    icon: asset("xbox.svg"),
    action: "link",
    url: (h) => `https://www.xbox.com/en-US/play/user/${encodeURIComponent(h)}`,
  },
  {
    id: "roblox",
    label: "Roblox",
    handle: ROBLOX.username,
    icon: asset("roblox.svg"),
    action: "link",
    url: () => `https://www.roblox.com/users/${ROBLOX.userId}/profile`,
  },
  // BattleTags have no public profile page, so clicking copies it.
  { id: "battlenet", label: "Battle.net", handle: "", icon: asset("battledotnet.svg"), action: "copy" },
];

export const OVERWATCH = {
  main: "Soldier: 76",
  tags: ["Soldier: 76 main", "Hitscan main overall"],
};

export const SKILLS = [
  {
    id: "3d",
    title: "3D Modeling",
    level: "Intermediate",
    text: "Polygonal and logic-based modeling, from CAD to Blender.",
    tags: ["Polygonal", "CAD", "Blender"],
  },
  {
    id: "code",
    title: "Software Engineering",
    level: "Intermediate",
    text: "Fluent in Python and Luau.",
    tags: ["Python", "Luau"],
  },
  {
    id: "lead",
    title: "Project Leadership",
    level: "Management",
    text: "Project spearheading and management-level occupations.",
    tags: ["Spearheading", "Management"],
  },
];

export const EXPERIENCE = [
  {
    id: "liethal",
    role: "Head of Staff",
    org: "Liethal",
    sub: "Sangre Interactive",
    image: asset("sangre.png"),
    link: "https://www.roblox.com/communities/35902406",
  },
  {
    id: "anomic-rp",
    role: "Community Manager",
    org: "Anomic Roleplay Community",
    sub: "Roblox community",
    image: asset("anomic-rp.png"),
    link: "https://www.roblox.com/communities/34924150",
  },
  {
    id: "anomic-comp",
    role: "Deputy Director",
    org: "Anomic Competitive",
    sub: "Anomic Discord",
    image: asset("anomic-discord.png"),
    link: "https://discord.gg/anomic",
  },
];

export const BIOGRAPHY = ["Guitar", "Fragrances", "Video Games", "Automobiles"];

export const MARQUEE = [
  "Dicey",
  "Seventeen",
  "He / Him",
  "3D Modeling",
  "Python · Luau",
  "Soldier: 76",
  "Guitar",
  "Fragrances",
  "Automobiles",
];
