import type { Project, ProjectCategory } from "@/types";

export const projectCategories: { id: ProjectCategory | "visi"; label: string }[] =
  [
    { id: "visi", label: "Visi" },
    { id: "bizness", label: "Bizness" },
    { id: "landing", label: "Landing" },
    { id: "e-veikals", label: "E-veikals" },
    { id: "redizains", label: "Redizains" },
  ];

export const projects: Project[] = [
  {
    id: "nordic-craft",
    title: "Nordic Craft",
    category: "bizness",
    industry: "Ražošana",
    summary:
      "Uzņēmuma mājaslapa ar skaidru pakalpojumu struktūru un pieprasījuma formu.",
    stack: ["Next.js", "Tailwind", "CMS"],
    result: "+48% pieprasījumu pirmajā mēnesī",
    accent: "#0F766E",
  },
  {
    id: "baltic-stay",
    title: "Baltic Stay",
    category: "landing",
    industry: "Tūrisms",
    summary:
      "Landing lapa viesu namam ar spēcīgu hero un rezervācijas aicinājumu.",
    stack: ["Next.js", "Framer Motion"],
    result: "3× vairāk rezervācijas pieprasījumu",
    accent: "#1D4E89",
  },
  {
    id: "sipols",
    title: "Sīpols Market",
    category: "e-veikals",
    industry: "Pārtika",
    summary:
      "Viegls e-veikals ar filtriem, grozu un skaidru checkout plūsmu.",
    stack: ["Next.js", "Stripe", "Sanity"],
    result: "Vidējais čeks +22%",
    accent: "#B45309",
  },
  {
    id: "atelier-riga",
    title: "Atelier Rīga",
    category: "redizains",
    industry: "Dizains",
    summary:
      "Pilnīgs redizains — no haotiskas lapas uz mierīgu, premium pieredzi.",
    stack: ["React", "Tailwind"],
    result: "Bounce rate −31%",
    accent: "#334155",
  },
  {
    id: "fitpath",
    title: "FitPath LV",
    category: "landing",
    industry: "Sports",
    summary:
      "Konversijas fokusa landing ar cenu kalkulatoru un WhatsApp CTA.",
    stack: ["Next.js", "Zod"],
    result: "Lead izmaksas −40%",
    accent: "#0E7490",
  },
  {
    id: "juristi",
    title: "Juridiskais birojs",
    category: "bizness",
    industry: "Pakalpojumi",
    summary:
      "Uzticības veidojoša mājaslapa ar komandu, pakalpojumiem un konsultācijas formu.",
    stack: ["Next.js", "SEO"],
    result: "1. lapa Google 3 atslēgvārdiem",
    accent: "#14532D",
  },
];
