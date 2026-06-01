import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Zap, Sparkles, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/shared/MotionWrapper";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive dental services at Universal Dental Centre — general dentistry, cosmetic treatments, orthodontics, implants, emergency care, and children's dentistry in Westmead NSW.",
};

const serviceIcons: Record<string, ReactNode> = {
  general: (
    <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.8}>
      <path d="M12 2C8 2 6 5 6 8c0 2 .5 4 1 5.5L8 18c.5 2 1.5 3 2.5 3H13.5c1 0 2-1 2.5-3l1-4.5C17.5 12 18 10 18 8c0-3-2-6-6-6z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cosmetic: <Sparkles className="w-7 h-7" />,
  orthodontics: (
    <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <circle cx="7" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="17" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  implants: <Shield className="w-7 h-7" />,
  emergency: <Zap className="w-7 h-7" />,
  children: <Heart className="w-7 h-7" />,
};

const highlights: Record<string, string> = {
  general: "Preventive care is the cornerstone of lifelong dental health.",
  cosmetic: "Achieve the confident smile you've always dreamed of.",
  orthodontics: "Straight teeth at any age — discreet and comfortable.",
  implants: "The closest thing to natural teeth — built to last a lifetime.",
  emergency: "Pain relief when you need it most. Same-day slots always available.",
  children: "Building healthy smiles and positive dental habits for life.",
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 60% 40%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <FadeIn>
            <Badge className="bg-white/15 text-white border-white/20 mb-5 tracking-widest uppercase text-xs">
              Our Services
            </Badge>
            <h1 className="font-montserrat font-black text-4xl md:text-6xl text-white mb-5">
              Complete Dental Care
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-100 to-teal-100">
                Under One Roof
              </span>
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              From your first check-up to a full smile transformation — our expert
              team offers comprehensive dental services for the whole family.
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Visual */}
              <FadeIn direction={i % 2 === 0 ? "left" : "right"}>
                <div
                  className={`rounded-3xl p-12 flex items-center justify-center min-h-[320px] relative overflow-hidden ${
                    i % 2 === 0
                      ? "gradient-teal"
                      : "bg-gradient-to-br from-primary-50 to-white border border-primary-100"
                  } ${i % 2 === 1 ? "lg:order-last" : ""}`}
                >
                  <div
                    className={`text-center ${i % 2 === 0 ? "text-white" : "text-primary-500"}`}
                  >
                    <div
                      className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 ${
                        i % 2 === 0
                          ? "bg-white/15 border border-white/20"
                          : "bg-primary-500 text-white"
                      }`}
                    >
                      {serviceIcons[service.id]}
                    </div>
                    <p
                      className={`font-montserrat font-bold text-xl ${
                        i % 2 === 0 ? "text-white" : "text-primary-500"
                      }`}
                    >
                      {service.title}
                    </p>
                    <p
                      className={`text-sm mt-2 max-w-xs mx-auto leading-relaxed ${
                        i % 2 === 0 ? "text-white/75" : "text-muted-foreground"
                      }`}
                    >
                      {highlights[service.id]}
                    </p>
                  </div>
                </div>
              </FadeIn>

              {/* Content */}
              <FadeIn direction={i % 2 === 0 ? "right" : "left"} delay={0.15}>
                <Badge variant="secondary" className="mb-4 tracking-widest uppercase text-xs">
                  {service.title}
                </Badge>
                <h2 className="font-montserrat font-black text-3xl md:text-4xl text-charcoal mb-4 leading-tight">
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0" />
                      <span className="text-sm text-charcoal">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact#appointment">
                  <Button>
                    Book {service.title}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* Health funds */}
      <section className="py-12 bg-primary-50/50 border-y border-primary-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-primary-600 tracking-widest uppercase mb-6">
            All Health Funds Accepted
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["Medibank", "Bupa", "HCF", "NIB", "CBHS", "HBF", "AHM", "Westfund"].map(
              (fund) => (
                <div
                  key={fund}
                  className="bg-white border border-border rounded-xl px-5 py-2.5 text-sm font-semibold text-charcoal shadow-sm"
                >
                  {fund}
                </div>
              )
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            HICAPS on-site for instant claiming. No-gap check-ups available for most
            health fund members.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white text-center">
        <FadeIn>
          <h2 className="font-montserrat font-black text-3xl md:text-4xl text-charcoal mb-4">
            Not Sure What You Need?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Book a comprehensive initial consultation and let our dentists
            create a personalised treatment plan for you.
          </p>
          <Link href="/contact#appointment">
            <Button size="lg">
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
