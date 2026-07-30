"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/content/faq";

export function Faq() {
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="section-pad" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="faq-heading" className="section-title">
            Biežāk uzdotie jautājumi
          </h2>
          <p className="section-lead">
            Īsas atbildes pirms zvana — ja kaut kas trūkst, raksti kontaktformā.
          </p>
        </motion.div>

        <Accordion className="mt-10">
          {faqItems.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left font-heading text-base sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
