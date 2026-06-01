import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/shared/MotionWrapper";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeadingProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <FadeIn
      className={cn(
        "max-w-3xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      {badge && (
        <Badge
          variant="secondary"
          className={cn(
            "mb-4 px-3 py-1 text-xs font-semibold tracking-widest uppercase",
            light
              ? "bg-white/20 text-white border-white/30"
              : "bg-primary-50 text-primary-600 border-primary-100"
          )}
        >
          {badge}
        </Badge>
      )}
      <h2
        className={cn(
          "font-montserrat text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4",
          light ? "text-white" : "text-charcoal"
        )}
      >
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="text-gradient">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base md:text-lg leading-relaxed",
            light ? "text-white/80" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
