export const SITE = {
  name: "DoggoDex",
  tagline: "Every good boy deserves a card.",
  description:
    "Upload a dog photo, discover its breed, and unlock handcrafted collectible cards. Play the frisbee mini-game to add figurines to your kennel.",
  url: "https://doggodex.app",
} as const;

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "/play", label: "Play" },
  { href: "/kennel", label: "Kennel" },
  { href: "/dex", label: "Dex" },
  { href: "/battle", label: "Battle" },
];
