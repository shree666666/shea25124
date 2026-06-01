"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/shared/SectionHeading";
import { Stagger, StaggerItem } from "@/components/shared/MotionWrapper";
import { TESTIMONIALS } from "@/lib/constants";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-200 fill-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((p) => (p + 1) % TESTIMONIALS.length);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          badge="Patient Stories"
          title="What Our Patients "
          highlight="Say About Us"
          subtitle="Don't just take our word for it — hear from the thousands of patients who trust Universal Dental Centre with their smiles."
        />

        {/* Featured testimonial carousel */}
        <div className="mt-14 relative">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-gradient-to-br from-primary-50 to-white border border-primary-100 rounded-3xl p-8 md:p-12 text-center relative"
              >
                <Quote className="w-10 h-10 text-primary-200 mx-auto mb-6" />
                <StarRating rating={TESTIMONIALS[active].rating} />
                <p className="mt-5 text-lg md:text-xl text-charcoal leading-relaxed font-medium italic">
                  &ldquo;{TESTIMONIALS[active].review}&rdquo;
                </p>
                <div className="mt-7 flex flex-col items-center gap-1.5">
                  <p className="font-montserrat font-bold text-charcoal">
                    {TESTIMONIALS[active].name}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap justify-center">
                    {TESTIMONIALS[active].service && (
                      <Badge variant="secondary" className="text-xs">
                        {TESTIMONIALS[active].service}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {TESTIMONIALS[active].date}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary-500 hover:text-primary-500 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active
                        ? "w-6 bg-primary-500"
                        : "w-2 bg-primary-200"
                    }`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary-500 hover:text-primary-500 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini reviews grid */}
        <Stagger
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          staggerDelay={0.08}
        >
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <StaggerItem key={t.id}>
              <div className="bg-white border border-border/60 rounded-2xl p-6 card-hover">
                <div className="flex items-center justify-between mb-3">
                  <StarRating rating={t.rating} />
                  {t.service && (
                    <Badge variant="teal" className="text-xs">
                      {t.service}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-charcoal/80 leading-relaxed line-clamp-4">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-semibold text-sm text-charcoal">{t.name}</p>
                  <span className="text-xs text-muted-foreground">{t.date}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Google badge */}
        <div className="mt-8 text-center">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white border border-border rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center shadow-sm text-sm font-bold text-blue-500">
              G
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-montserrat font-bold text-sm text-charcoal">
                  4.8
                </span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                312+ reviews on Google
              </p>
            </div>
            <span className="text-xs text-primary-500 group-hover:underline">
              Read all →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
