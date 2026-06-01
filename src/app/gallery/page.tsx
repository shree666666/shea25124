import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/MotionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See our modern dental clinic, state-of-the-art equipment, and beautiful smile transformations at Universal Dental Centre Westmead.",
};

const beforeAfter = [
  { label: "Teeth Whitening", desc: "In-chair whitening — dramatic results in 60 mins" },
  { label: "Veneers", desc: "Porcelain veneers — complete smile makeover" },
  { label: "Invisalign", desc: "12-month Invisalign treatment" },
  { label: "Implants", desc: "Single tooth implant — natural looking result" },
  { label: "Composite Bonding", desc: "Chipped tooth repair with composite" },
  { label: "Crown", desc: "All-ceramic crown replacing damaged tooth" },
];

const clinicFeatures = [
  "Reception & Waiting Area",
  "Treatment Room 1",
  "Treatment Room 2",
  "Sterilisation Suite",
  "Digital X-ray Room",
  "Consultation Room",
  "Children's Corner",
  "Modern Equipment",
  "Panoramic X-ray",
];

const tealShades = [
  "from-primary-400 to-primary-600",
  "from-primary-300 to-primary-500",
  "from-primary-500 to-primary-700",
  "from-teal-400 to-primary-600",
  "from-primary-200 to-primary-400",
  "from-primary-600 to-charcoal",
];

export default function GalleryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 40% 60%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <FadeIn>
            <Badge className="bg-white/15 text-white border-white/20 mb-5 tracking-widest uppercase text-xs">
              Gallery
            </Badge>
            <h1 className="font-montserrat font-black text-4xl md:text-6xl text-white mb-5">
              See the Difference
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-100 to-teal-100">
                We Make
              </span>
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Browse our clinic, meet our team&apos;s work, and see real smile
              transformations from real patients.
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Before & After */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="Smile Transformations"
            title="Before & "
            highlight="After"
            subtitle="Real results from real patients. All treatments performed by our expert team at Universal Dental Centre."
          />
          <Stagger className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {beforeAfter.map((item, i) => (
              <StaggerItem key={item.label}>
                <div className="group rounded-2xl overflow-hidden border border-border/60 card-hover">
                  {/* Before/After split visual */}
                  <div className="relative h-52 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${tealShades[i % tealShades.length]} opacity-20`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex gap-0 w-full h-full">
                        <div className="flex-1 bg-gray-100 flex items-center justify-center">
                          <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-2 flex items-center justify-center">
                              <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-gray-400" stroke="currentColor" strokeWidth={1.5}>
                                <path d="M12 2C8 2 6 5 6 8c0 2 .5 4 1 5.5L8 18c.5 2 1.5 3 2.5 3H13.5c1 0 2-1 2.5-3l1-4.5C17.5 12 18 10 18 8c0-3-2-6-6-6z" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                            <span className="text-xs text-gray-400 font-medium">Before</span>
                          </div>
                        </div>
                        <div className="w-0.5 bg-white z-10" />
                        <div
                          className={`flex-1 bg-gradient-to-br ${tealShades[i % tealShades.length]} flex items-center justify-center`}
                        >
                          <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-white/20 mx-auto mb-2 flex items-center justify-center">
                              <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-white" stroke="currentColor" strokeWidth={1.5}>
                                <path d="M12 2C8 2 6 5 6 8c0 2 .5 4 1 5.5L8 18c.5 2 1.5 3 2.5 3H13.5c1 0 2-1 2.5-3l1-4.5C17.5 12 18 10 18 8c0-3-2-6-6-6z" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                            <span className="text-xs text-white font-medium">After</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {item.label}
                    </Badge>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Clinic photos */}
      <section className="section-padding bg-primary-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="Our Clinic"
            title="A Modern, "
            highlight="Welcoming Environment"
            subtitle="Designed with your comfort in mind — every detail has been carefully considered."
          />
          <Stagger
            className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4"
            staggerDelay={0.06}
          >
            {clinicFeatures.map((feature, i) => (
              <StaggerItem key={feature}>
                <div
                  className={`rounded-2xl overflow-hidden aspect-video bg-gradient-to-br ${tealShades[i % tealShades.length]} opacity-80 flex items-center justify-center card-hover cursor-pointer group`}
                >
                  <div className="text-center text-white p-4">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-white/30 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={1.5}>
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold opacity-90">{feature}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white text-center">
        <FadeIn>
          <h2 className="font-montserrat font-black text-3xl md:text-4xl text-charcoal mb-4">
            Ready for Your{" "}
            <span className="text-gradient">Smile Transformation?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Book a consultation today and let us create a personalised treatment
            plan to achieve the smile you deserve.
          </p>
          <Link href="/contact#appointment">
            <Button size="lg">
              Book Now
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
