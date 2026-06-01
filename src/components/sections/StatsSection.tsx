"use client";

import React from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import { STATS } from "@/lib/constants";

function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const numericMatch = value.match(/^(\d+)/);
  const prefix = numericMatch ? "" : "";
  const suffix = value.replace(/^\d+/, "");
  const numericValue = numericMatch ? parseInt(numericMatch[1]) : null;
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1500, bounce: 0 });

  useEffect(() => {
    if (inView && numericValue !== null) {
      motionVal.set(numericValue);
    }
  }, [inView, motionVal, numericValue]);

  useEffect(() => {
    if (numericValue === null) return;
    return spring.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = prefix + Math.round(v) + suffix;
      }
    });
  }, [spring, prefix, suffix, numericValue]);

  if (numericValue === null) {
    return <span ref={ref}>{value}</span>;
  }
  return <span ref={ref}>0{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-white border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="font-montserrat font-black text-4xl md:text-5xl text-primary-500 mb-1 group-hover:scale-105 transition-transform duration-300">
                <AnimatedStat value={stat.value} />
              </div>
              <p className="font-semibold text-charcoal text-sm md:text-base">
                {stat.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {stat.sublabel}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
