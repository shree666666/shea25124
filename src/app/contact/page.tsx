import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/shared/MotionWrapper";
import { CLINIC_INFO } from "@/lib/constants";
import AppointmentForm from "@/components/sections/AppointmentForm";

export const metadata: Metadata = {
  title: "Contact & Book Appointment",
  description:
    "Book an appointment at Universal Dental Centre Westmead. Call us on (02) 9688 8070 or book online. Same-day emergency appointments available.",
};

const contactInfo = [
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Phone",
    value: CLINIC_INFO.phone,
    sub: "Mon–Sat during business hours",
    href: `tel:${CLINIC_INFO.phone}`,
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: CLINIC_INFO.email,
    sub: "We reply within 2 hours",
    href: `mailto:${CLINIC_INFO.email}`,
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Address",
    value: CLINIC_INFO.address,
    sub: "Free parking available nearby",
    href: CLINIC_INFO.googleMapsUrl,
  },
];

const hours = [
  { day: "Monday", time: CLINIC_INFO.hours.monday },
  { day: "Tuesday", time: CLINIC_INFO.hours.tuesday },
  { day: "Wednesday", time: CLINIC_INFO.hours.wednesday },
  { day: "Thursday", time: CLINIC_INFO.hours.thursday },
  { day: "Friday", time: CLINIC_INFO.hours.friday },
  { day: "Saturday", time: CLINIC_INFO.hours.saturday },
  { day: "Sunday", time: CLINIC_INFO.hours.sunday },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero py-24 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <FadeIn>
            <Badge className="bg-white/15 text-white border-white/20 mb-5 tracking-widest uppercase text-xs">
              Contact Us
            </Badge>
            <h1 className="font-montserrat font-black text-4xl md:text-6xl text-white mb-5">
              Book Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-100 to-teal-100">
                Appointment
              </span>
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Ready to take the first step? Book online, call us, or drop in —
              we&apos;re here for you.
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Main content */}
      <section id="appointment" className="section-padding bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left — contact info */}
            <div className="lg:col-span-2 space-y-8">
              <FadeIn direction="left">
                <h2 className="font-montserrat font-black text-2xl md:text-3xl text-charcoal mb-6">
                  Get in Touch
                </h2>

                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-border/60 hover:border-primary-300 hover:bg-primary-50/30 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-charcoal leading-snug">
                          {item.value}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </FadeIn>

              {/* Hours */}
              <FadeIn direction="left" delay={0.15}>
                <div className="bg-primary-50/50 rounded-2xl p-6 border border-primary-100">
                  <div className="flex items-center gap-2.5 mb-5">
                    <Clock className="w-5 h-5 text-primary-500" />
                    <h3 className="font-montserrat font-bold text-base text-charcoal">
                      Opening Hours
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {hours.map((h) => {
                      const today = new Date().toLocaleDateString("en-AU", { weekday: "long" });
                      const isToday = today === h.day;
                      return (
                        <div
                          key={h.day}
                          className={`flex justify-between items-center py-1 ${
                            isToday ? "text-primary-600 font-semibold" : ""
                          }`}
                        >
                          <span className="text-sm">
                            {h.day}
                            {isToday && (
                              <span className="ml-2 text-xs bg-primary-500 text-white rounded-full px-2 py-0.5">
                                Today
                              </span>
                            )}
                          </span>
                          <span
                            className={`text-sm ${
                              h.time === "Closed"
                                ? "text-muted-foreground"
                                : ""
                            }`}
                          >
                            {h.time}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </FadeIn>

              {/* Features */}
              <FadeIn direction="left" delay={0.25}>
                <div className="space-y-2">
                  {CLINIC_INFO.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0" />
                      <span className="text-sm text-charcoal">{f}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right — booking form */}
            <FadeIn className="lg:col-span-3" direction="right">
              <div className="bg-white rounded-3xl border border-border/60 shadow-xl p-8 md:p-10">
                <div className="mb-7">
                  <h2 className="font-montserrat font-black text-2xl text-charcoal mb-2">
                    Request an Appointment
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    Fill out the form below and we&apos;ll confirm your appointment
                    within 2 business hours.
                  </p>
                </div>
                <AppointmentForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-primary-50/30">
        <div className="max-w-7xl mx-auto px-6 pb-12">
          <FadeIn>
            <div className="rounded-3xl overflow-hidden border border-primary-100 h-80 relative bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary-500 text-white flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="font-montserrat font-bold text-lg text-charcoal mb-2">
                  Find Us in Westmead
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {CLINIC_INFO.address}
                </p>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-500 hover:text-primary-600 transition-colors"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
