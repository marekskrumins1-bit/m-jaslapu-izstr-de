"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

type Props = {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProjectModal({ project, open, onOpenChange }: Props) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg border-border bg-background sm:max-w-xl">
        <div
          className="h-36 w-full rounded-md"
          style={{
            background: `linear-gradient(135deg, ${project.accent} 0%, #0c1222 100%)`,
          }}
          aria-hidden
        />
        <DialogHeader className="text-left">
          <DialogTitle className="font-heading text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {project.industry} · {project.category}
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
          {project.summary}
        </p>
        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Stack
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-md bg-secondary px-2.5 py-1 text-xs text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="rounded-md bg-mist px-3 py-2 text-sm font-medium text-brand">
          Rezultāts: {project.result}
        </p>
        <a
          href="#cenas"
          onClick={() => onOpenChange(false)}
          className={cn(
            buttonVariants(),
            "bg-brand text-brand-foreground hover:bg-brand/90",
          )}
        >
          Vēlos līdzīgu projektu
        </a>
      </DialogContent>
    </Dialog>
  );
}
