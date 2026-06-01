"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(8, "Enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  preferredDate: z.string().min(1, "Please select a date"),
  preferredTime: z.string().min(1, "Please select a time"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const SERVICES_LIST = [
  "General Check-up & Clean",
  "Teeth Whitening",
  "Veneers / Cosmetic Dentistry",
  "Invisalign / Orthodontics",
  "Dental Implants",
  "Root Canal Treatment",
  "Fillings & Restorations",
  "Children's Dentistry",
  "Emergency Appointment",
  "Other",
];

const TIMES = [
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM",
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
];

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form submitted:", data);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-8"
      >
        <div className="w-20 h-20 rounded-full bg-primary-50 border-2 border-primary-200 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-primary-500" />
        </div>
        <h3 className="font-montserrat font-bold text-2xl text-charcoal mb-3">
          Request Received!
        </h3>
        <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Thank you! Our team will confirm your appointment within 2 business
          hours. Check your email for a confirmation.
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => setSubmitted(false)}
        >
          Book Another Appointment
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            placeholder="Jane"
            {...register("firstName")}
            className={errors.firstName ? "border-red-400" : ""}
          />
          {errors.firstName && (
            <p className="text-xs text-red-500">{errors.firstName.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            placeholder="Smith"
            {...register("lastName")}
            className={errors.lastName ? "border-red-400" : ""}
          />
          {errors.lastName && (
            <p className="text-xs text-red-500">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Contact row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@example.com"
            {...register("email")}
            className={errors.email ? "border-red-400" : ""}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(02) 9XXX XXXX"
            {...register("phone")}
            className={errors.phone ? "border-red-400" : ""}
          />
          {errors.phone && (
            <p className="text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Service */}
      <div className="space-y-1.5">
        <Label>Service *</Label>
        <Select onValueChange={(v) => setValue("service", v, { shouldValidate: true })}>
          <SelectTrigger className={errors.service ? "border-red-400" : ""}>
            <SelectValue placeholder="Select a service..." />
          </SelectTrigger>
          <SelectContent>
            {SERVICES_LIST.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && (
          <p className="text-xs text-red-500">{errors.service.message}</p>
        )}
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="preferredDate">Preferred Date *</Label>
          <Input
            id="preferredDate"
            type="date"
            {...register("preferredDate")}
            min={new Date().toISOString().split("T")[0]}
            className={errors.preferredDate ? "border-red-400" : ""}
          />
          {errors.preferredDate && (
            <p className="text-xs text-red-500">{errors.preferredDate.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label>Preferred Time *</Label>
          <Select onValueChange={(v) => setValue("preferredTime", v, { shouldValidate: true })}>
            <SelectTrigger className={errors.preferredTime ? "border-red-400" : ""}>
              <SelectValue placeholder="Select time..." />
            </SelectTrigger>
            <SelectContent>
              {TIMES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.preferredTime && (
            <p className="text-xs text-red-500">{errors.preferredTime.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="message">Additional Notes (optional)</Label>
        <Textarea
          id="message"
          placeholder="Any special requests, health concerns, or questions..."
          {...register("message")}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <CalendarDays className="w-4 h-4" />
            Request Appointment
          </>
        )}
      </Button>
      <p className="text-xs text-center text-muted-foreground">
        Our team will confirm within 2 business hours. For urgent appointments,
        please call us directly.
      </p>
    </form>
  );
}
