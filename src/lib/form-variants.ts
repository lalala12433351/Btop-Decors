import type { FormAudience } from "@/types/consultation";

type FormVariant = {
  steps: Record<1 | 2, { title: string; subtitle: string }>;
  /** Short points shown under the title of step 1. */
  highlights?: readonly string[];
  namePlaceholder: string;
  phonePlaceholder: string;
  areaPlaceholder: string;
  submitLabel: string;
  successMessage: string;
};

/** Wording of the enquiry form: one version for homeowners, one for designers. */
export const FORM_VARIANTS: Record<FormAudience, FormVariant> = {
  home: {
    steps: {
      1: {
        title: "Let's get you started",
        subtitle: "Share your details and our team will reach out to schedule your free consultation",
      },
      2: {
        title: "Tell us about your home",
        subtitle: "A few quick details help us match you with the right designer",
      },
    },
    namePlaceholder: "Your name",
    phonePlaceholder: "Your number",
    areaPlaceholder: "Select area",
    submitLabel: "Book free consultation",
    successMessage: "Our design team will call you shortly to schedule your free consultation.",
  },
  designer: {
    steps: {
      1: {
        title: "Let's work together",
        subtitle: "Share your details and our team will call you about trade pricing and samples",
      },
      2: {
        title: "Tell us about your studio",
        subtitle: "A few quick details help us prepare for your next project",
      },
    },
    highlights: ["Trade pricing", "One contact person"],
    namePlaceholder: "Your name",
    phonePlaceholder: "Work number",
    areaPlaceholder: "Select area",
    submitLabel: "Become a trade partner",
    successMessage: "Our team will call you shortly to talk about working with your studio.",
  },
};
