import { contactSchema } from "@/lib/contact-schema";
import { SERVICES } from "@/lib/content/services";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";

/**
 * Lead-capture endpoint. Sends each enquiry to your inbox through Resend (https://resend.com).
 * Needs RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (see .env.example).
 * When they are not set it answers 503 and the site falls back to a mailto draft,
 * so the form is never a dead end.
 */
export async function POST(request: Request) {
  let json: unknown;
  try { json = await request.json(); } catch { return Response.json({ ok: false, error: "invalid_json" }, { status: 400 }); }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) return Response.json({ ok: false, error: "invalid_input" }, { status: 400 });
  const values = parsed.data;

  // Honeypot filled in: pretend success so bots learn nothing.
  if (values.website) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const project = SERVICES.find((s) => s.slug === values.projectType)?.name ?? values.projectType;
  const layer = values.priority === "all" ? "Across the brand / not sure" : FRAMEWORK_LAYERS.find((l) => l.slug === values.priority)?.title ?? values.priority;
  const text = [
    `Name: ${values.name}`,
    `Company: ${values.company || "Not provided"}`,
    `Email: ${values.email}`,
    `Project: ${project}`,
    `Layer priority: ${layer}`,
    "",
    values.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()),
        reply_to: values.email,
        subject: `Summus inquiry from ${values.name}${values.company ? ` (${values.company})` : ""}`,
        text,
      }),
    });
    if (!response.ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
