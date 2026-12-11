import type { ConsultationFormData } from "@/types/consultation";
import { validateConsultation } from "@/lib/validation";

/**
 * Receives consultation requests from the hero form.
 * TODO: send the lead to your CRM, email or Google Sheet here.
 */
export async function POST(request: Request) {
  let data: ConsultationFormData;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const errors = validateConsultation({
    ...data,
    rooms: Array.isArray(data?.rooms) ? data.rooms : [],
  });
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  return Response.json({ ok: true });
}
