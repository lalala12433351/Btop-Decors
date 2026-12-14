import type { ConsultationFormData } from "@/types/consultation";
import { validateConsultation } from "@/lib/validation";

const text = (value: unknown) => (typeof value === "string" ? value : "");

/**
 * Receives enquiries from the homepage form and the designers page form; `audience` says which.
 * TODO: send the lead to your CRM, email or Google Sheet here. Until then it is not saved anywhere.
 */
export async function POST(request: Request) {
  let body: Partial<Record<keyof ConsultationFormData, unknown>> | null;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const data: ConsultationFormData = {
    audience: body?.audience === "designer" ? "designer" : "home",
    name: text(body?.name),
    countryCode: text(body?.countryCode),
    phone: text(body?.phone),
    whatsappUpdates: body?.whatsappUpdates === true,
    area: text(body?.area),
    propertyType: text(body?.propertyType),
    studio: text(body?.studio),
    needs: Array.isArray(body?.needs) ? body.needs.map(text).filter(Boolean) : [],
    timeline: text(body?.timeline),
  };

  const errors = validateConsultation(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  return Response.json({ ok: true });
}
