"use client";

import { motion, useReducedMotion } from "framer-motion";
import { aboutContent } from "@/content/about";

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="par-mani" className="section-pad bg-white/50" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:items-start">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 id="about-heading" className="section-title">
              {aboutContent.heading}
            </h2>
            <p className="section-lead">{aboutContent.lead}</p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/85">
              {aboutContent.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-6 border-l-2 border-brand pl-6"
          >
            {aboutContent.points.map((point) => (
              <li key={point.title}>
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {point.text}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
