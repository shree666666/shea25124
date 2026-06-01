"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Star,
  CheckCircle2,
  ArrowRight,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CLINIC_INFO } from "@/lib/constants";

const floatingCards = [
  {
    icon: <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />,
    title: "4.8 Star Rating",
    sub: "312+ Google reviews",
    delay: 0.4,
    position: "top-[15%] right-[5%] md:right-[8%]",
  },
  {
    icon: <CheckCircle2 className="w-4 h-4 text-green-400" />,
    title: "Same-Day Emergency",
    sub: "Always available",
    delay: 0.6,
    position: "bottom-[25%] right-[5%] md:right-[8%]",
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden gradient-hero">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 1px, transparent 1px),
                             radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Large teal orb */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-primary-400/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-primary-600/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="bg-white/15 text-white border-white/20 mb-6 px-3 py-1.5 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm">
              Westmead &amp; Oatlands, Sydney NSW
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-montserrat text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6"
          >
            Your Smile
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-100 to-teal-100">
              Deserves the Best
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl"
          >
            Trusted by thousands of families across Westmead. Advanced,
            compassionate dental care from routine check-ups to full smile
            transformations — all under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <Link href="/contact#appointment">
              <Button
                size="xl"
                variant="white"
                className="w-full sm:w-auto group"
              >
                <CalendarDays className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href={`tel:${CLINIC_INFO.phone}`}>
              <Button
                size="xl"
                variant="outline"
                className="w-full sm:w-auto border-white/40 text-white hover:bg-white/10 hover:text-white"
              >
                <Phone className="w-4 h-4" />
                {CLINIC_INFO.phone}
              </Button>
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {[
              "All health funds accepted",
              "HICAPS on-site",
              "Child dental benefits",
              "No gap check-ups",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-200 shrink-0" />
                <span className="text-sm text-white/75">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — visual */}
        <div className="relative hidden lg:flex items-center justify-center">
          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md"
          >
            {/* Glass card */}
            <div className="glass-dark border border-white/20 rounded-3xl p-8 backdrop-blur-xl">
              {/* Rating display */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20">
                  <span className="font-montserrat font-black text-white text-2xl">U</span>
                </div>
                <div>
                  <p className="font-montserrat font-bold text-white text-sm">
                    Universal Dental Centre
                  </p>
                  <p className="text-white/60 text-xs">Westmead, NSW</p>
                </div>
              </div>

              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="font-montserrat font-black text-white text-4xl mb-1">
                4.8
              </p>
              <p className="text-white/60 text-sm mb-6">
                Based on 312+ Google reviews
              </p>

              <div className="space-y-3">
                {[
                  { label: "5 stars", pct: 82 },
                  { label: "4 stars", pct: 12 },
                  { label: "3 stars", pct: 4 },
                  { label: "2 stars", pct: 1 },
                  { label: "1 star", pct: 1 },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="text-xs text-white/60 w-12 shrink-0">
                      {row.label}
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.pct}%` }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="h-full rounded-full bg-yellow-400"
                      />
                    </div>
                    <span className="text-xs text-white/60 w-8 text-right">
                      {row.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Floating cards */}
          {floatingCards.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: card.delay }}
              className={`absolute ${card.position} bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-2xl shadow-black/20 border border-white/50`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center">
                  {card.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-charcoal">{card.title}</p>
                  <p className="text-xs text-muted-foreground">{card.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
