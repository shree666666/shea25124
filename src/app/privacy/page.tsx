import type { Metadata } from "next";
import { FadeIn } from "@/components/shared/MotionWrapper";
import { CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Universal Dental Centre Westmead.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <FadeIn>
        <h1 className="font-montserrat font-black text-4xl text-charcoal mb-3">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground mb-10">Last updated: June 2025</p>

        <div className="prose prose-slate max-w-none space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              1. Information We Collect
            </h2>
            <p>
              Universal Dental Centre collects personal information necessary to
              provide dental services, including your name, contact details,
              health history, and insurance information. We collect information
              when you book appointments, fill in patient forms, or contact us
              directly.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information to provide dental treatment, manage
              appointments, process health fund claims, send appointment
              reminders, and comply with legal obligations under Australian
              privacy law.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              3. Disclosure of Information
            </h2>
            <p>
              We do not sell or share your personal information with third
              parties except where required by law or with your consent (e.g.,
              referral to a specialist).
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              4. Data Security
            </h2>
            <p>
              We implement appropriate security measures to protect your personal
              information from unauthorised access, disclosure, or misuse.
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              5. Your Rights
            </h2>
            <p>
              You may request access to, correction of, or deletion of your
              personal information at any time by contacting us at{" "}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="text-primary-500 hover:underline"
              >
                {CLINIC_INFO.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-montserrat font-bold text-xl text-charcoal mb-3">
              6. Contact
            </h2>
            <p>
              For privacy-related enquiries, contact us at{" "}
              {CLINIC_INFO.address} or call {CLINIC_INFO.phone}.
            </p>
          </section>
        </div>
      </FadeIn>
    </div>
  );
}
