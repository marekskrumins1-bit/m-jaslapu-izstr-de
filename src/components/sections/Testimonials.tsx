"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section
      id="atsauksmes"
      className="section-pad bg-white/50"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="testimonials-heading" className="section-title">
            Atsauksmes
          </h2>
          <p className="section-lead">
            Ko saka klienti pēc palaišanas — nevis tikai pēc mockup skatīšanās.
          </p>
        </motion.div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.li
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-l-2 border-brand pl-5"
            >
              <blockquote className="text-base leading-relaxed text-ink sm:text-lg">
                “{item.quote}”
              </blockquote>
              <footer className="mt-4 text-sm text-muted-foreground">
                <cite className="not-italic font-medium text-ink">{item.name}</cite>
                {" · "}
                {item.role}
              </footer>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
