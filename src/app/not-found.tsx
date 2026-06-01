import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/MotionWrapper";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <FadeIn className="text-center px-6">
        <div className="w-24 h-24 rounded-3xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-6">
          <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12" stroke="currentColor" strokeWidth={1.5}>
            <path d="M12 2C8 2 6 5 6 8c0 2 .5 4 1 5.5L8 18c.5 2 1.5 3 2.5 3H13.5c1 0 2-1 2.5-3l1-4.5C17.5 12 18 10 18 8c0-3-2-6-6-6z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="font-montserrat font-black text-5xl text-charcoal mb-3">404</h1>
        <h2 className="font-montserrat font-bold text-xl text-charcoal mb-4">
          Page Not Found
        </h2>
        <p className="text-muted-foreground max-w-sm mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
          <Link href="/contact#appointment">
            <Button variant="outline">Book Appointment</Button>
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
