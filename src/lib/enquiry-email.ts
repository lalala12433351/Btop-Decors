import type { ConsultationFormData, SelectOption } from "@/types/consultation";
import { AREAS, PROPERTY_TYPES, ROOMS, TIMELINES, TRADE_PROJECT_TYPES } from "@/lib/form-options";

const labelOf = (options: SelectOption[], value: string) => options.find((o) => o.value === value)?.label ?? "";
const labelsOf = (options: SelectOption[], values: string[]) =>
  options.filter((o) => values.includes(o.value)).map((o) => o.label).join(", ");

/** A client reaching out: homepage, products, curtains and contact forms. */
const clientTemplate = (data: ConsultationFormData) => ({
  subject: `Client enquiry: ${data.name.trim()}`,
  opening: "Hi Btop Decors, you have received a new enquiry FROM A CLIENT through your website!",
  message: [
    "I'm looking for help with my space and I'd like to book a free consultation.",
    `Property: ${labelOf(PROPERTY_TYPES, data.propertyType)}`,
    `What I need: ${labelsOf(ROOMS, data.needs)}`,
    `When I want to start: ${labelOf(TIMELINES, data.timeline)}`,
  ],
});

/** A partner reaching out: the form on the B2B page. */
const partnerTemplate = (data: ConsultationFormData) => ({
  subject: `Partner enquiry: ${data.studio.trim()}`,
  opening: "You have received a new enquiry FROM A PARTNER through your website!",
  message: [
    `I'm from ${data.studio.trim()}. We'd like to partner with you and hear about your trade pricing and samples.`,
    `Projects we work on: ${labelsOf(TRADE_PROJECT_TYPES, data.needs)}`,
    `Next project starts: ${labelOf(TIMELINES, data.timeline)}`,
  ],
});

/** The email's fields. Web3Forms lists them in the message; `subject`, `from_name` and `email` (reply-to) are special to it. */
export function enquiryFields(data: ConsultationFormData, submittedAt = new Date()): Record<string, string> {
  const { subject, opening, message } = data.audience === "designer" ? partnerTemplate(data) : clientTemplate(data);
  const email = data.email.trim();

  return {
    subject,
    from_name: "Btop Decors Website",
    Enquiry: opening,
    name: data.name.trim(),
    ...(email ? { email } : {}),
    phone: `${data.countryCode} ${data.phone.trim()}`,
    message: [
      ...message,
      `Area: ${labelOf(AREAS, data.area)}`,
    ].join("\n"),
    "Submitted On": new Intl.DateTimeFormat("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(submittedAt),
    "Next step": "Please review the enquiry and get in touch with the customer at your earliest convenience.",
  };
}

/**
 * Emails an enquiry through Web3Forms, to the address the access key belongs to. Throws if it wasn't accepted.
 * Runs in the browser because the free plan doesn't take requests from servers.
 */
export async function sendEnquiry(data: ConsultationFormData): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) throw new Error("Enquiry not sent: NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is missing. See .env.example.");

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: accessKey, ...enquiryFields(data) }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || !result?.success) throw new Error(`Enquiry not sent: Web3Forms answered ${response.status}.`);
}
