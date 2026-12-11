"use client";

import { useState } from "react";
import type { ConsultationFormData, FormErrors } from "@/types/consultation";
import { validateStepOne, validateStepTwo } from "@/lib/validation";
import Button from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/icons";
import FormHeader from "./FormHeader";
import TrustBadges from "./TrustBadges";
import StepContactDetails from "./StepContactDetails";
import StepProjectDetails from "./StepProjectDetails";
import FormSuccess from "./FormSuccess";
import LegalNote from "./LegalNote";

const TOTAL_STEPS = 2;

const INITIAL_DATA: ConsultationFormData = {
  name: "",
  countryCode: "+91",
  phone: "",
  whatsappUpdates: true,
  city: "",
  propertyType: "",
  rooms: [],
  timeline: "",
};

const STEP_COPY = {
  1: {
    title: "Let's get you started",
    subtitle: "Share your details and our team will reach out to schedule your free consultation",
  },
  2: {
    title: "Tell us about your home",
    subtitle: "A few quick details help us match you with the right designer",
  },
} as const;

type Status = "idle" | "submitting" | "success" | "error";

export default function ConsultationForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [data, setData] = useState<ConsultationFormData>(INITIAL_DATA);
  const [touched, setTouched] = useState<Partial<Record<keyof ConsultationFormData, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const stepErrors: FormErrors = step === 1 ? validateStepOne(data) : validateStepTwo(data);
  const isStepValid = Object.keys(stepErrors).length === 0;

  // Only show an error once the visitor has left that field.
  const visibleErrors: FormErrors = Object.fromEntries(
    Object.entries(stepErrors).filter(([field]) => touched[field as keyof ConsultationFormData]),
  );

  const handleChange = <K extends keyof ConsultationFormData>(field: K, value: ConsultationFormData[K]) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: keyof ConsultationFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isStepValid) return;

    if (step === 1) {
      setStep(2);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <FormCard>
        <FormSuccess name={data.name} />
      </FormCard>
    );
  }

  const copy = STEP_COPY[step];

  return (
    <FormCard>
      <form onSubmit={handleSubmit} noValidate aria-labelledby="consultation-title" className="space-y-6">
        <FormHeader title={copy.title} subtitle={copy.subtitle} step={step} totalSteps={TOTAL_STEPS} />

        {step === 1 ? (
          <>
            <TrustBadges />
            <StepContactDetails data={data} errors={visibleErrors} onChange={handleChange} onBlur={handleBlur} />
          </>
        ) : (
          <StepProjectDetails data={data} errors={visibleErrors} onChange={handleChange} onBlur={handleBlur} />
        )}

        {status === "error" && (
          <p role="alert" className="rounded-[3px] bg-error/10 px-4 py-3 text-[14px] text-error">
            Something went wrong. Please try again.
          </p>
        )}

        <div className="flex gap-3 pt-2">
          {step === 2 && (
            <Button type="button" variant="ghost" onClick={() => setStep(1)} aria-label="Back to your details">
              <ArrowLeftIcon className="size-4" />
            </Button>
          )}
          <Button type="submit" disabled={!isStepValid || status === "submitting"}>
            {step === 1 ? "Next" : status === "submitting" ? "Sending…" : "Book free consultation"}
          </Button>
        </div>

        <LegalNote />
      </form>
    </FormCard>
  );
}

function FormCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="consultation"
      className="w-full min-w-0 scroll-mt-24 rounded-2xl bg-white p-6 shadow-[0_24px_60px_-20px_rgba(20,14,10,0.45)] sm:p-10"
    >
      {children}
    </div>
  );
}
