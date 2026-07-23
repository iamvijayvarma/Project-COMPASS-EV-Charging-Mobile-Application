import * as React from "react";
import { cn } from "./utils";

type SkeletonProps = React.ComponentProps<"div">;

function Skeleton({ className, ...props }: SkeletonProps) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("liquid-skeleton rounded-md", className)} {...props} />;
}

function CardListSkeleton({ count = 3, className }: { count?: number; className?: string }) {
  return (
    <div aria-busy="true" aria-label="Loading content" className={cn("space-y-3", className)}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="rounded-[24px] border border-white/[0.05] bg-card/30 p-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 w-11 shrink-0 rounded-[14px]" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-3.5 w-[58%] rounded-full" />
              <Skeleton className="h-2.5 w-[35%] rounded-full" />
            </div>
            <Skeleton className="h-6 w-10 rounded-full" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading content</span>
    </div>
  );
}

function EmptyState({ icon, title, description, className }: { icon: React.ReactNode; title: string; description?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center px-6 py-12 text-center", className)}>
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-[22px] border border-white/[0.08] liquid-glass-subtle">{icon}</div>
      <h2 className="text-[17px] font-bold tracking-[-0.2px] text-white">{title}</h2>
      {description && <p className="mt-1.5 max-w-[260px] text-[12px] font-medium leading-relaxed text-white/42">{description}</p>}
    </div>
  );
}

export { Skeleton, CardListSkeleton, EmptyState };
