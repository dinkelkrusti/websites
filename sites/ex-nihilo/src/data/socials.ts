/**
 * Profiles shown in the socials bar, in this order. An entry without a URL is
 * not shown. For a new network, also add its icon to SocialLinks.astro.
 */
export const socials = [
  // Violeta's personal profile until the duo has its own
  {
    network: "instagram",
    label: "Instagram (Violeta Kadesha)",
    url: "https://www.instagram.com/isle_of_the_dead/",
  },
] as const satisfies { network: string; label: string; url: string }[];
