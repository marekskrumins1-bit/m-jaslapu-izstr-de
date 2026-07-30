"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/lib/site";

const schema = z.object({
  name: z.string().min(2, "Ievadi vārdu"),
  email: z.string().email("Nederīgs e-pasts"),
  phone: z.string().optional(),
  message: z.string().min(10, "Ziņa pārāk īsa (min. 10 simboli)"),
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

export function Contact() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="kontakti" className="section-pad pb-28 lg:pb-28" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="contact-heading" className="section-title">
            Kontakti
          </h2>
          <p className="section-lead">
            Pastāsti par projektu — atbildēšu personīgi ar skaidru nākamo soli un
            orientējošu tāmi.
          </p>
          <ul className="mt-8 space-y-3 text-sm sm:text-base">
            <li>
              <span className="text-muted-foreground">E-pasts · </span>
              <a
                href={siteConfig.emailHref}
                className="font-medium text-ink underline-offset-4 hover:underline focus-ring rounded-sm"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <span className="text-muted-foreground">Telefons · </span>
              <a
                href={siteConfig.phoneHref}
                className="font-medium text-ink underline-offset-4 hover:underline focus-ring rounded-sm"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <span className="text-muted-foreground">Atrašanās · </span>
              <span className="font-medium text-ink">
                {siteConfig.address.locality}, {siteConfig.address.country}
              </span>
            </li>
          </ul>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="relative space-y-4 rounded-md border border-border bg-white/80 p-5 sm:p-7"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Vārds</Label>
              <Input id="name" autoComplete="name" {...register("name")} aria-invalid={!!errors.name} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-pasts</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Telefons (neobligāti)</Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              {...register("phone")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Ziņa / īss briefs</Label>
            <Textarea
              id="message"
              rows={5}
              placeholder="Kāda tipa lapa, termiņš, budžeta diapazons..."
              {...register("message")}
              aria-invalid={!!errors.message}
            />
            {errors.message && (
              <p className="text-xs text-destructive">{errors.message.message}</p>
            )}
          </div>

          <div className="absolute -left-[9999px]" aria-hidden>
            <Label htmlFor="website">Website</Label>
            <Input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            size="lg"
            className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" aria-hidden />
                Sūta...
              </>
            ) : (
              <>
                Nosūtīt
                <Send aria-hidden />
              </>
            )}
          </Button>

          {status === "success" && (
            <p className="text-sm text-brand" role="status">
              Paldies! Ziņa saņemta — atbildēšu drīz.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              Neizdevās nosūtīt. Mēģini vēlreiz vai raksti uz {siteConfig.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
