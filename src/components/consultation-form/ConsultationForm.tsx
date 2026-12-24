"use client";

import { useRef, useState } from "react";
import type { ConsultationFormData, FormAudience, FormErrors } from "@/types/consultation";
import { CONTACT } from "@/lib/contact";
import { sendEnquiry } from "@/lib/enquiry-email";
import { FORM_VARIANTS } from "@/lib/form-variants";
import { validateStepOne, validateStepTwo } from "@/lib/validation";
import Button from "@/components/ui/Button";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import FormHeader from "./FormHeader";
import FormHighlights from "./FormHighlights";
import StepContactDetails from "./StepContactDetails";
import StepProjectDetails from "./StepProjectDetails";
import FormSuccess from "./FormSuccess";
import LegalNote from "./LegalNote";

const INITIAL_DATA: Omit<ConsultationFormData, "audience"> = {
  name: "",
  countryCode: "+91",
  phone: "",
  email: "",
  area: "",
  propertyType: "",
  studio: "",
  needs: [],
  timeline: "",
};

type Status = "idle" | "submitting" | "success" | "error";

type ConsultationFormProps = {
  /** Picks the wording and the questions in step 2. */
  audience?: FormAudience;
  /** Extra content under the thank-you message. */
  successExtra?: React.ReactNode;
  /** Called once the enquiry has been accepted. */
  onSent?: () => void;
};

export default function ConsultationForm({ audience = "home", successExtra, onSent }: ConsultationFormProps) {
  const copy = FORM_VARIANTS[audience];
  const [step, setStep] = useState<1 | 2>(1);
  const [data, setData] = useState<ConsultationFormData>({ ...INITIAL_DATA, audience });
  const [touched, setTouched] = useState<Partial<Record<keyof ConsultationFormData, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const trapRef = useRef<HTMLInputElement>(null);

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
      // People never see the hidden field, so only a spam bot fills it in: send nothing.
      if (!trapRef.current?.value) await sendEnquiry(data);
      setStatus("success");
      onSent?.();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <FormCard>
        <div className="p-6 sm:p-7">
          <FormSuccess name={data.name} message={copy.successMessage}>
            {successExtra}
          </FormSuccess>
        </div>
      </FormCard>
    );
  }

  return (
    <FormCard>
      <form onSubmit={handleSubmit} noValidate aria-labelledby="consultation-title">
        <div className="bg-ink px-5 py-5 sm:px-7 sm:py-6">
          <FormHeader {...copy.steps[step]} />
          {step === 1 && copy.highlights && <FormHighlights items={copy.highlights} />}
        </div>

        <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          {step === 1 ? (
            <StepContactDetails data={data} errors={visibleErrors} onChange={handleChange} onBlur={handleBlur} />
          ) : (
            <StepProjectDetails data={data} errors={visibleErrors} onChange={handleChange} onBlur={handleBlur} />
          )}

          {status === "error" && (
            <p role="alert" className="rounded-xl bg-error/10 px-4 py-3 text-[14px] text-error">
              We couldn&apos;t send your enquiry. Please try again, or call us on{" "}
              <a href={CONTACT.phone.href} className="font-medium whitespace-nowrap underline underline-offset-2">
                {CONTACT.phone.label}
              </a>
              .
            </p>
          )}

          {/* Spam trap, see handleSubmit. */}
          <input ref={trapRef} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex gap-3 pt-1">
            {step === 2 && (
              <Button type="button" variant="ghost" onClick={() => setStep(1)} aria-label="Back to your details">
                <ArrowLeftIcon className="size-4" />
              </Button>
            )}
            <Button type="submit" disabled={!isStepValid || status === "submitting"}>
              {step === 1 ? "Continue" : status === "submitting" ? "Sending…" : copy.submitLabel}
              {step === 1 && <ArrowRightIcon className="size-4" />}
            </Button>
          </div>

          <LegalNote />
        </div>
      </form>
    </FormCard>
  );
}

function FormCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[440px] overflow-hidden rounded-2xl bg-cream shadow-[0_24px_60px_-20px_rgba(20,14,10,0.3)]">
      {children}
    </div>
  );
}
