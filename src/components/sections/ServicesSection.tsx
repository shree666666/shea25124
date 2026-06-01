"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  AlignCenter,
  Shield,
  Zap,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/shared/SectionHeading";
import { Stagger, StaggerItem } from "@/components/shared/MotionWrapper";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  tooth: <Shield className="w-6 h-6" />,
  sparkles: <Sparkles className="w-6 h-6" />,
  aligncenter: <AlignCenter className="w-6 h-6" />,
  shield: <Shield className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  heart: <Heart className="w-6 h-6" />,
};
void iconMap;

const serviceIcons: Record<string, React.ReactNode> = {
  general: (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.8}>
      <path d="M12 2C8 2 6 5 6 8c0 2 .5 4 1 5.5L8 18c.5 2 1.5 3 2.5 3H13.5c1 0 2-1 2.5-3l1-4.5C17.5 12 18 10 18 8c0-3-2-6-6-6z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  cosmetic: <Sparkles className="w-6 h-6" />,
  orthodontics: (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <circle cx="7" cy="12" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="17" cy="12" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  ),
  implants: <Shield className="w-6 h-6" />,
  emergency: <Zap className="w-6 h-6" />,
  children: <Heart className="w-6 h-6" />,
};

export default function ServicesSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-white to-primary-50/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          badge="What We Offer"
          title="Comprehensive "
          highlight="Dental Care"
          subtitle="From preventive check-ups to full smile transformations, our expert team delivers outstanding results in a comfortable, modern environment."
        />

        <Stagger
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.08}
          delay={0.1}
        >
          {SERVICES.map((service, i) => (
            <StaggerItem key={service.id}>
              <Link href={`/services#${service.id}`}>
                <Card
                  className={cn(
                    "card-hover cursor-pointer h-full border-border/60 group overflow-hidden",
                    i === 4 && "border-primary-200 bg-primary-50/50"
                  )}
                >
                  <CardContent className="p-7">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300",
                        i === 4
                          ? "bg-primary-500 text-white"
                          : "bg-primary-50 text-primary-500 group-hover:bg-primary-500 group-hover:text-white"
                      )}
                    >
                      {serviceIcons[service.id] || iconMap[service.icon]}
                    </div>
                    <h3 className="font-montserrat font-bold text-lg text-charcoal mb-2.5 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-1.5">
                      {service.features.slice(0, 3).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-charcoal/70"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-center gap-1 text-primary-500 text-sm font-semibold group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button size="lg" variant="outline">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
