"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0c1222_0%,#12303a_42%,#0f766e_100%)]" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(125,211,252,0.18),transparent_40%),radial-gradient(circle_at_60%_80%,rgba(15,118,110,0.45),transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
        <motion.div
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl"
          animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl"
          animate={reduce ? undefined : { x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-28 pt-28 sm:px-8 sm:pb-32 sm:pt-32 lg:justify-center lg:px-12 lg:pb-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-heading text-sm font-medium tracking-[0.18em] text-teal-200/90 uppercase sm:text-base">
            {siteConfig.name}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Mājaslapas, kas pārdod — ne tikai izskatās labi
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Veidoju ātras, modernās lapas biznesam — mācoties un strādājot
            pašmācības ceļā ar mūsdienīgiem rīkiem. Skaidra struktūra, spēcīgs
            CTA un personīga atbildība par rezultātu.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#cenas"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 bg-white px-6 text-ink hover:bg-white/90",
              )}
            >
              Saņemt tāmi
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
            </a>
            <a
              href="#portfolio"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-12 border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white",
              )}
            >
              Skatīt darbus
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            <li>
              <span className="font-heading text-lg font-semibold text-white">1:1</span>{" "}
              darbs ar izstrādātāju
            </li>
            <li>
              <span className="font-heading text-lg font-semibold text-white">2–5 ned.</span>{" "}
              tipiskā piegāde
            </li>
            <li>
              <span className="font-heading text-lg font-semibold text-white">LV</span>{" "}
              — Rīga un attālināti
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
