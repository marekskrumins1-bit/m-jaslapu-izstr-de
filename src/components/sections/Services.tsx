"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, Paintbrush, Search, Wrench } from "lucide-react";
import { services } from "@/content/services";

const icons = [Code2, Paintbrush, Search, Wrench];

export function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="pakalpojumi" className="section-pad" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="services-heading" className="section-title">
            Pakalpojumi
          </h2>
          <p className="section-lead">
            Viss, kas nepieciešams no pirmās idejas līdz stabilai, uzturētai lapai —
            bez liekas birokrātijas.
          </p>
        </motion.div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.li
                key={service.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="border-t border-border pt-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-mist text-brand">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-sm text-ink/80">
                      {service.includes.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#cenas"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand/80 focus-ring rounded-sm"
                    >
                      Saņemt tāmi
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
