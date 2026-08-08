/** Chemins publics des visuels (source : dossier /asset) */
export const ggmmAssets = {
  logo: "/brand/logo.png",
  logoAlt: "/brand/logo-alt.jpg",
  gerant: "/team/gerant.jpeg",
  coGerant: "/team/co-gerant.jpeg",
} as const;

export const ggmmLeadership = [
  {
    role: "Gérant",
    image: ggmmAssets.gerant,
    imageAlt: "Gérant GGMM",
  },
  {
    role: "Co-gérant",
    image: ggmmAssets.coGerant,
    imageAlt: "Co-gérant GGMM",
  },
] as const;
