import type { Metadata } from "next";
import { FadeIn } from "@/components/shared/MotionWrapper";
import { CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Universal Dental Centre Westmead.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <FadeIn>
        <h1 className="font-montserrat font-black text-4xl text-charcoal mb-3">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-10">Last updated: June 2025</p>

        <div className="prose prose-slate max-w-none space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              1. Appointments
            </h2>
            <p>
              Appointments must be cancelled or rescheduled at least 24 hours in
              advance. Late cancellations or no-shows may incur a cancellation fee.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              2. Payment
            </h2>
            <p>
              Payment is required at the time of service. We accept cash, EFTPOS,
              credit cards, and all major health funds via HICAPS. Payment plans
              are available for eligible treatments.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              3. Health Information
            </h2>
            <p>
              You must disclose all relevant medical history and current
              medications to ensure safe and effective treatment. Failure to
              disclose may impact treatment outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              4. Website Use
            </h2>
            <p>
              The content on this website is for general information only and
              does not constitute dental advice. Please consult one of our dentists
              for professional advice.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              5. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of New South Wales, Australia.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              6. Contact
            </h2>
            <p>
              For questions about these terms, contact us at {CLINIC_INFO.address}{" "}
              or call {CLINIC_INFO.phone}.
            </p>
          </section>
        </div>
      </FadeIn>
    </div>
  );
}
