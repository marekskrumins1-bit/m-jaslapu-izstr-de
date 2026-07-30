import { MessageSquareText, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function StickyContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2 backdrop-blur-md sm:px-4 lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-secondary text-sm font-medium text-ink focus-ring"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Zvani
        </a>
        <a
          href="#cenas"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-brand text-sm font-medium text-brand-foreground focus-ring"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden />
          Tāme
        </a>
      </div>
    </div>
  );
}
