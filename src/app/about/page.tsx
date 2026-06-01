import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Heart,
  Users,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/MotionWrapper";
import { TEAM_MEMBERS, CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Universal Dental Centre — our team, values, and commitment to exceptional dental care in Westmead, Sydney NSW.",
};

const values = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Patient-Centred Care",
    description:
      "Every treatment plan is tailored to your unique needs, concerns, and goals. We listen first, treat second.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Clinical Excellence",
    description:
      "Our team undergoes continuous professional development to deliver the highest standard of care.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Community Trust",
    description:
      "We&apos;re proud to be the trusted dental home for thousands of Westmead families for over 15 years.",
  },
];

const milestones = [
  { year: "2009", event: "Universal Dental Centre opens in Westmead" },
  { year: "2013", event: "Expanded to 6 treatment chairs; added orthodontics" },
  { year: "2017", event: "Introduced digital X-rays and 3D scanning technology" },
  { year: "2020", event: "COVID-safe protocols; launched online booking" },
  { year: "2023", event: "Awarded Top-Rated Dental Clinic in Western Sydney" },
  { year: "2024", event: "Achieved 4.8★ Google rating from 300+ reviews" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <FadeIn>
            <Badge className="bg-white/15 text-white border-white/20 mb-5 tracking-widest uppercase text-xs">
              About Us
            </Badge>
            <h1 className="font-montserrat font-black text-4xl md:text-6xl text-white mb-5">
              The Heart Behind
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-100 to-teal-100">
                Your Smile
              </span>
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              We&apos;re more than a dental clinic. We&apos;re a team of passionate
              professionals dedicated to creating healthy, confident smiles for
              every patient.
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <Badge variant="secondary" className="mb-4 tracking-widest uppercase text-xs">
                Our Story
              </Badge>
              <h2 className="font-montserrat font-black text-3xl md:text-4xl text-charcoal mb-6 leading-tight">
                15+ Years of Smiles in{" "}
                <span className="text-gradient">Westmead</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2009, Universal Dental Centre was born from a simple
                  belief: that every patient deserves world-class dental care
                  delivered with genuine compassion. What started as a small
                  two-chair practice has grown into one of Western Sydney&apos;s most
                  trusted dental clinics.
                </p>
                <p>
                  Over the years, we&apos;ve invested in the latest technology —
                  digital X-rays, 3D cone beam CT scanning, and digital smile
                  design — while never losing sight of what matters most: the
                  people in our chairs.
                </p>
                <p>
                  Today, our team of six specialist and general dentists cares
                  for thousands of families across Westmead, Oatlands, Parramatta,
                  and beyond.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-500 shrink-0" />
                <span className="text-sm text-charcoal">
                  {CLINIC_INFO.address}
                </span>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary-100" />
                <div className="space-y-6">
                  {milestones.map((m) => (
                    <div key={m.year} className="flex gap-5 pl-12 relative">
                      <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {m.year.slice(2)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-primary-500 tracking-wider">
                          {m.year}
                        </span>
                        <p className="text-sm text-charcoal mt-0.5">{m.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-primary-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="Our Values"
            title="What Drives "
            highlight="Everything We Do"
          />
          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.1}>
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-border/60 text-center card-hover">
                  <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-5">
                    {v.icon}
                  </div>
                  <h3 className="font-montserrat font-bold text-lg text-charcoal mb-3">
                    {v.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed"
                     dangerouslySetInnerHTML={{ __html: v.description }}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="Meet the Team"
            title="Expert Dentists You Can "
            highlight="Trust"
            subtitle="Our experienced, compassionate team is dedicated to providing you with the highest standard of dental care."
          />

          <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.1}>
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.name}>
                <div className="group text-center">
                  {/* Avatar placeholder */}
                  <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center border-4 border-white shadow-xl group-hover:shadow-2xl group-hover:shadow-primary-500/20 transition-all duration-300">
                    <span className="font-montserrat font-black text-5xl text-primary-500">
                      {member.name.split(" ")[1][0]}
                    </span>
                  </div>
                  <h3 className="font-montserrat font-bold text-xl text-charcoal mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary-500 font-medium text-sm mb-4">
                    {member.title}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.qualifications.map((q) => (
                      <Badge key={q} variant="secondary" className="text-xs">
                        {q}
                      </Badge>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-12 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-white/50 text-xs uppercase tracking-widest mb-8">
            Memberships &amp; Accreditations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["ADA Member", "AHPRA Registered", "CDBS Provider", "Invisalign Certified", "HICAPS"].map((item) => (
              <div
                key={item}
                className="text-white/60 text-sm font-semibold border border-white/15 rounded-full px-5 py-2"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white text-center">
        <FadeIn>
          <h2 className="font-montserrat font-black text-3xl md:text-4xl text-charcoal mb-4">
            Ready to Experience the{" "}
            <span className="text-gradient">Difference?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Book your first appointment today and see why thousands of Westmead
            families trust us with their smiles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact#appointment">
              <Button size="lg">
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline">
                View Our Services
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
