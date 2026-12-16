import type { ConsultationFormData, FormErrors } from "@/types/consultation";

function isValidPhone(countryCode: string, phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return countryCode === "+91" ? /^[6-9]\d{9}$/.test(digits) : /^\d{6,14}$/.test(digits);
}

export function validateStepOne(data: ConsultationFormData): FormErrors {
  const errors: FormErrors = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your name";
  }

  if (!isValidPhone(data.countryCode, data.phone)) {
    errors.phone = "Please enter a valid phone number";
  }

  const email = data.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please check your email address";
  }

  if (!data.area) {
    errors.area = "Please select your area";
  }

  return errors;
}

export function validateStepTwo(data: ConsultationFormData): FormErrors {
  const errors: FormErrors = {};

  if (data.audience === "designer") {
    if (data.studio.trim().length < 2) {
      errors.studio = "Please enter your studio name";
    }
  } else if (!data.propertyType) {
    errors.propertyType = "Please select your property type";
  }
  if (data.needs.length === 0) {
    errors.needs = "Pick at least one option";
  }
  if (!data.timeline) {
    errors.timeline = "Please select a timeline";
  }

  return errors;
}
