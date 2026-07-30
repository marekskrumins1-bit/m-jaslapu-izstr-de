export const siteConfig = {
  name: "Mājaslapu izstrāde",
  shortName: "Mājaslapu izstrāde",
  ownerName: "Mareks",
  description:
    "Ātras, modernās mājaslapas biznesam — no pašmācīta izstrādātāja, kurš strādā ar mūsdienīgiem rīkiem un personīgu pieeju.",
  url: "https://majaslapu-izstrade.lv",
  locale: "lv_LV",
  phone: "+371 2000 0000",
  phoneHref: "tel:+37120000000",
  email: "info@majaslapu-izstrade.lv",
  emailHref: "mailto:info@majaslapu-izstrade.lv",
  address: {
    locality: "Rīga",
    country: "Latvija",
  },
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

export const navLinks = [
  { href: "#par-mani", label: "Par mani" },
  { href: "#pakalpojumi", label: "Pakalpojumi" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#cenas", label: "Cenas" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakti", label: "Kontakti" },
] as const;
