"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projectCategories, projects } from "@/content/projects";
import { ProjectModal } from "@/components/portfolio/ProjectModal";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export function Portfolio() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<ProjectCategory | "visi">("visi");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      filter === "visi"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <section id="portfolio" className="section-pad bg-white/50" aria-labelledby="portfolio-heading">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="portfolio-heading" className="section-title">
            Portfolio
          </h2>
          <p className="section-lead">
            Izvēlēti darbi — no landing lapām līdz e-veikaliem. Filtrē un atver detaļas.
          </p>
        </motion.div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Portfolio filtri"
        >
          {projectCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              className={cn(
                "h-10 rounded-md px-3.5 text-sm transition-colors focus-ring",
                filter === category.id
                  ? "bg-ink text-white"
                  : "bg-secondary text-ink hover:bg-secondary/80",
              )}
              aria-pressed={filter === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <motion.li
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <button
                type="button"
                onClick={() => setActive(project)}
                className="group w-full text-left focus-ring rounded-md"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-md transition-transform duration-500 group-hover:scale-[1.015]"
                  style={{
                    background: `linear-gradient(145deg, ${project.accent} 0%, #0c1222 85%)`,
                  }}
                >
                  <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:28px_28px]" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-12">
                    <p className="text-xs tracking-wide text-white/70 uppercase">
                      {project.industry}
                    </p>
                    <p className="font-heading text-lg font-semibold text-white">
                      {project.title}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                  {project.summary}
                </p>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <ProjectModal
        project={active}
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      />
    </section>
  );
}
