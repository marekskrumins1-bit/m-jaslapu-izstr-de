import type { SiteType } from "@/types";

export type CalculatorInput = {
  siteType: SiteType;
  pages: number;
  cms: boolean;
  blog: boolean;
  seo: boolean;
  maintenance: boolean;
  rush: boolean;
};

const basePrice: Record<SiteType, number> = {
  landing: 490,
  bizness: 990,
  "e-veikals": 1890,
  redizains: 790,
};

const pagePrice: Record<SiteType, number> = {
  landing: 0,
  bizness: 80,
  "e-veikals": 100,
  redizains: 60,
};

export function estimatePrice(input: CalculatorInput): {
  min: number;
  max: number;
} {
  let total = basePrice[input.siteType];

  const extraPages = Math.max(0, input.pages - (input.siteType === "landing" ? 1 : 5));
  total += extraPages * pagePrice[input.siteType];

  if (input.cms) total += 180;
  if (input.blog) total += 120;
  if (input.seo) total += 150;
  if (input.maintenance) total += 90;
  if (input.rush) total += Math.round(total * 0.2);

  const min = Math.round(total * 0.9);
  const max = Math.round(total * 1.15);

  return { min, max };
}

export const siteTypeOptions: { value: SiteType; label: string; hint: string }[] =
  [
    { value: "landing", label: "Landing lapa", hint: "1–2 ekrāni, spēcīgs CTA" },
    { value: "bizness", label: "Biznesa mājaslapa", hint: "Pakalpojumi, par mums, kontakti" },
    { value: "e-veikals", label: "E-veikals", hint: "Produkti, grozs, maksājumi" },
    { value: "redizains", label: "Redizains", hint: "Esošās lapas atsvaidzināšana" },
  ];
