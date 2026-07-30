import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "izstrade",
    title: "Mājaslapu izstrāde",
    description:
      "No koncepcijas līdz publiskai lapai — ātra, skaidra un gatava klientu piesaistei. Strādāju ar tevi tieši, no sākuma līdz palaišanai.",
    includes: [
      "Dizains un izstrāde",
      "Mobilā versija",
      "SEO pamati",
      "Palaišana un īsa apmācība",
    ],
  },
  {
    id: "redizains",
    title: "Redizains",
    description:
      "Atsvaidzinu novecojušu lapu: saglabāju to, kas strādā, un laboju to, kas bremzē konversiju.",
    includes: [
      "UX audits",
      "Jauna vizuālā valoda",
      "Veiktspējas uzlabojumi",
      "Saturs un struktūra",
    ],
  },
  {
    id: "seo",
    title: "SEO optimizācija",
    description:
      "Tehniskais SEO, satura struktūra un ātrums, lai tevi atrastu Google — nevis konkurentu.",
    includes: [
      "Tehniskā pārbaude",
      "Meta un struktūras dati",
      "Lapu ātrums",
      "Atslēgvārdu plāns",
    ],
  },
  {
    id: "uzturesana",
    title: "Uzturēšana",
    description:
      "Pēc palaišanas nepalieku “pazudis” — atjauninājumi, drošība, nelielas izmaiņas un atbalsts.",
    includes: [
      "Regulāri atjauninājumi",
      "Backup un drošība",
      "Nelieli labojumi",
      "Prioritārs atbalsts",
    ],
  },
];
