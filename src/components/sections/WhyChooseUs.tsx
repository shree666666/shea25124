"use client";

import React from "react";
import { Award, Clock, CreditCard, Zap, Users, Shield } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { Stagger, StaggerItem } from "@/components/shared/MotionWrapper";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  award: <Award className="w-6 h-6" />,
  clock: <Clock className="w-6 h-6" />,
  creditcard: <CreditCard className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
  shield: <Shield className="w-6 h-6" />,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding gradient-teal text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      <div className="absolute -right-48 -top-48 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -left-48 -bottom-48 w-96 h-96 rounded-full bg-white/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          badge="Why Patients Choose Us"
          title="The "
          highlight="Universal Dental"
          subtitle=" Difference"
          light
          centered
        />
        {/* fix the hacky title split above */}

        <Stagger
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.08}
          delay={0.1}
        >
          {WHY_CHOOSE_US.map((item) => (
            <StaggerItem key={item.title}>
              <div className="group glass-dark border border-white/20 rounded-2xl p-7 hover:bg-white/15 transition-all duration-300 hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center mb-5 text-white group-hover:bg-white/25 transition-colors">
                  {iconMap[item.icon]}
                </div>
                <h3 className="font-montserrat font-bold text-lg text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
