"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, CalendarDays, ArrowRight, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO } from "@/lib/constants";

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-charcoal via-primary-900 to-charcoal relative overflow-hidden">
      {/* Decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary-400/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary-300 text-sm font-semibold tracking-widest uppercase mb-4">
              Ready to get started?
            </p>
            <h2 className="font-montserrat font-black text-4xl md:text-5xl text-white leading-tight mb-5">
              Book Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-teal-300">
                Appointment Today
              </span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Join thousands of satisfied patients at Westmead&apos;s most trusted
              dental clinic. New patient check-ups available with no gap for
              most health fund members.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact#appointment">
                <Button size="xl" variant="default" className="group">
                  <CalendarDays className="w-5 h-5" />
                  Book Online
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href={`tel:${CLINIC_INFO.phone}`}>
                <Button
                  size="xl"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right — info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {[
              {
                icon: <Phone className="w-5 h-5 text-primary-400" />,
                label: "Call Us",
                value: CLINIC_INFO.phone,
                sub: "Mon–Sat during business hours",
                href: `tel:${CLINIC_INFO.phone}`,
              },
              {
                icon: <MapPin className="w-5 h-5 text-primary-400" />,
                label: "Visit Us",
                value: CLINIC_INFO.address,
                sub: "Free parking available",
                href: CLINIC_INFO.googleMapsUrl,
              },
              {
                icon: <Clock className="w-5 h-5 text-primary-400" />,
                label: "Opening Hours",
                value: "Mon–Thu: 8 AM – 7 PM",
                sub: "Fri: 8–5 PM · Sat: 9 AM–3 PM",
                href: null,
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4 bg-white/8 border border-white/15 rounded-2xl px-6 py-5 hover:bg-white/12 hover:border-primary-500/40 transition-all duration-300 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider font-medium mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-white font-semibold text-sm leading-snug">
                        {item.value}
                      </p>
                      <p className="text-white/50 text-xs mt-0.5">{item.sub}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 ml-auto group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                  </a>
                ) : (
                  <div className="flex items-center gap-4 bg-white/8 border border-white/15 rounded-2xl px-6 py-5">
                    <div className="w-11 h-11 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider font-medium mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-white font-semibold text-sm leading-snug">
                        {item.value}
                      </p>
                      <p className="text-white/50 text-xs mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
