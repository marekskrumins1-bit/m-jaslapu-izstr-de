"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { buttonVariants } from "@/components/ui/button";
import { estimatePrice, siteTypeOptions } from "@/lib/calculator";
import type { SiteType } from "@/types";
import { cn } from "@/lib/utils";

export function Calculator() {
  const reduce = useReducedMotion();
  const [siteType, setSiteType] = useState<SiteType>("bizness");
  const [pages, setPages] = useState(6);
  const [cms, setCms] = useState(true);
  const [blog, setBlog] = useState(false);
  const [seo, setSeo] = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [rush, setRush] = useState(false);

  const price = useMemo(
    () =>
      estimatePrice({
        siteType,
        pages,
        cms,
        blog,
        seo,
        maintenance,
        rush,
      }),
    [siteType, pages, cms, blog, seo, maintenance, rush],
  );

  const extras = [
    { id: "cms", label: "CMS satura pārvaldībai", checked: cms, onChange: setCms },
    { id: "blog", label: "Blogs / jaunumi", checked: blog, onChange: setBlog },
    { id: "seo", label: "SEO paplašinātais komplekts", checked: seo, onChange: setSeo },
    {
      id: "maintenance",
      label: "Uzturēšana (pirmais mēnesis)",
      checked: maintenance,
      onChange: setMaintenance,
    },
    {
      id: "rush",
      label: "Steidzama piegāde (+20%)",
      checked: rush,
      onChange: setRush,
    },
  ] as const;

  return (
    <section id="cenas" className="section-pad" aria-labelledby="calculator-heading">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="calculator-heading" className="section-title">
            Cenu kalkulators
          </h2>
          <p className="section-lead">
            Aptuvena tāme dažu klikšķu laikā. Precīzu piedāvājumu sagatavosim pēc īsa briefa.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="space-y-8">
            <fieldset>
              <legend className="text-sm font-medium text-ink">Projekta tips</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {siteTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSiteType(option.value);
                      if (option.value === "landing") setPages(1);
                      else if (pages < 5) setPages(5);
                    }}
                    className={cn(
                      "rounded-md border px-4 py-3 text-left transition-colors focus-ring",
                      siteType === option.value
                        ? "border-brand bg-mist"
                        : "border-border bg-white/70 hover:border-brand/40",
                    )}
                    aria-pressed={siteType === option.value}
                  >
                    <span className="block text-sm font-medium text-ink">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {option.hint}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="pages" className="text-sm font-medium text-ink">
                  Lapu skaits
                </Label>
                <span className="font-heading text-lg font-semibold text-ink">
                  {pages}
                </span>
              </div>
              <Slider
                id="pages"
                className="mt-4"
                min={1}
                max={20}
                step={1}
                value={[pages]}
                onValueChange={(value) => {
                  const next = Array.isArray(value) ? value[0] : value;
                  setPages(typeof next === "number" ? next : 1);
                }}
                disabled={siteType === "landing"}
              />
              {siteType === "landing" && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Landing lapai tipiski pietiek ar 1 galveno skatu.
                </p>
              )}
            </div>

            <fieldset className="space-y-3">
              <legend className="text-sm font-medium text-ink">Papildu iespējas</legend>
              {extras.map((extra) => (
                <label
                  key={extra.id}
                  htmlFor={extra.id}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-border bg-white/70 px-3 py-3"
                >
                  <Checkbox
                    id={extra.id}
                    checked={extra.checked}
                    onCheckedChange={(checked) =>
                      extra.onChange(checked === true)
                    }
                  />
                  <span className="text-sm text-ink">{extra.label}</span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="h-fit rounded-md border border-border bg-ink p-6 text-white sm:p-8">
            <p className="text-sm text-white/65">Orientējošā cena</p>
            <p className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              €{price.min.toLocaleString("lv-LV")} – €
              {price.max.toLocaleString("lv-LV")}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Galīgā tāme atkarīga no satura, dizaina dziļuma un integrācijām.
              Bez saistībām — atbildu parasti 1 darba dienas laikā.
            </p>
            <a
              href="#kontakti"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 h-12 w-full bg-white text-ink hover:bg-white/90",
              )}
            >
              Saņemt precīzu tāmi
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
