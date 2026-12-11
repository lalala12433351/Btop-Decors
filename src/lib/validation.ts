import type { ConsultationFormData, FormErrors } from "@/types/consultation";

export function validateStepOne(data: ConsultationFormData): FormErrors {
  const errors: FormErrors = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your name";
  }

  const digits = data.phone.replace(/\D/g, "");
  const isIndia = data.countryCode === "+91";
  if (isIndia ? !/^[6-9]\d{9}$/.test(digits) : !/^\d{6,14}$/.test(digits)) {
    errors.phone = "Please enter a valid phone number";
  }

  if (!data.city) {
    errors.city = "Please select your city";
  }

  return errors;
}

export function validateStepTwo(data: ConsultationFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.propertyType) {
    errors.propertyType = "Please select your property type";
  }
  if (data.rooms.length === 0) {
    errors.rooms = "Pick at least one option";
  }
  if (!data.timeline) {
    errors.timeline = "Please select a timeline";
  }

  return errors;
}

export function validateConsultation(data: ConsultationFormData): FormErrors {
  return { ...validateStepOne(data), ...validateStepTwo(data) };
}
