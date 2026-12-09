"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { SERVICES } from "@/lib/content/services";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { SITE } from "@/lib/content/site";

type Status = "editing" | "sending" | "sent" | "draft-ready";
interface Props { initialInterest?: string; initialService?: string; }

const LABELS = { name: "Name", company: "Company", email: "Email", projectType: "What are you considering?", priority: "Which layer feels most urgent?", message: "What needs to change?" } as const;

export function ContactForm({ initialInterest, initialService }: Props) {
  const [status, setStatus] = useState<Status>("editing");
  const [sendError, setSendError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      priority: FRAMEWORK_LAYERS.some((layer) => layer.slug === initialInterest) || initialInterest === "all" ? initialInterest : "",
      projectType: SERVICES.some((service) => service.slug === initialService) ? initialService : "",
    },
  });

  function openMailDraft(values: ContactValues) {
    const projectName = SERVICES.find((service) => service.slug === values.projectType)?.name ?? values.projectType;
    const layerName = FRAMEWORK_LAYERS.find((layer) => layer.slug === values.priority)?.title ?? values.priority;
    const body = [`Name: ${values.name}`, `Company: ${values.company || "Not provided"}`, `Email: ${values.email}`, `Project: ${projectName}`, `Priority: ${layerName}`, "", values.message].join("\n");
    window.location.assign(`mailto:${SITE.email}?${new URLSearchParams({ subject: `Summus inquiry from ${values.name}`, body }).toString()}`);
    setStatus("draft-ready");
  }

  async function submit(values: ContactValues) {
    setStatus("sending");
    setSendError("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (response.ok) { setStatus("sent"); return; }
      if (response.status === 503) { openMailDraft(values); return; } // sending service not configured yet
      throw new Error("send_failed");
    } catch {
      setStatus("editing");
      setSendError(`We couldn't send that just now. Please try again, or email ${SITE.email} directly.`);
    }
  }

  if (status === "sent") return <div role="status" className="rounded-sm border border-blue/20 bg-[#edf4f8] p-8">
    <h2 className="font-serif text-3xl">Thank you. We have your message.</h2>
    <p className="mt-3 text-charcoal/75">A senior member of the practice will read it and reply to the email address you gave. In the meantime, the <a href="/diagnostic" className="font-semibold text-blue underline underline-offset-4">2-minute diagnostic</a> is a good way to see where your brand stands.</p>
  </div>;

  if (status === "draft-ready") return <div role="status" className="rounded-sm border border-blue/20 bg-[#edf4f8] p-8">
    <h2 className="font-serif text-3xl">Your inquiry is ready to send.</h2>
    <p className="mt-3 text-charcoal/75">Your email app should open with the details filled in. Press Send in that draft to complete your inquiry.</p>
    <a href={`mailto:${SITE.email}`} className="mt-5 inline-block font-bold text-blue">Open a new email instead →</a>
  </div>;

  const err = (field: keyof ContactValues) => errors[field] && <p role="alert" className="mt-2 text-sm text-red-700">{errors[field]?.message as string}</p>;
  const base = "min-h-12 w-full rounded-sm border border-charcoal/20 px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

  return <form onSubmit={handleSubmit(submit)} noValidate className="grid gap-5 sm:grid-cols-2">
    <div><label htmlFor="name" className="mb-2 block text-sm font-semibold">{LABELS.name}</label><input id="name" autoComplete="name" {...register("name")} className={base} aria-invalid={!!errors.name} />{err("name")}</div>
    <div><label htmlFor="company" className="mb-2 block text-sm font-semibold">{LABELS.company} <span className="font-normal text-charcoal/65">(optional)</span></label><input id="company" autoComplete="organization" {...register("company")} className={base} /></div>
    <div className="sm:col-span-2"><label htmlFor="email" className="mb-2 block text-sm font-semibold">{LABELS.email}</label><input id="email" type="email" autoComplete="email" {...register("email")} className={base} aria-invalid={!!errors.email} />{err("email")}</div>
    <div><label htmlFor="projectType" className="mb-2 block text-sm font-semibold">{LABELS.projectType}</label>
      <select id="projectType" {...register("projectType")} className={base}><option value="">Select an engagement</option>{SERVICES.map((service) => <option key={service.slug} value={service.slug}>{service.name}</option>)}</select>{err("projectType")}</div>
    <div><label htmlFor="priority" className="mb-2 block text-sm font-semibold">{LABELS.priority}</label>
      <select id="priority" {...register("priority")} className={base}><option value="">Select a layer</option><option value="all">Across the brand / not sure</option>{FRAMEWORK_LAYERS.map((layer) => <option key={layer.slug} value={layer.slug}>{layer.title}</option>)}</select>{err("priority")}</div>
    <div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block text-sm font-semibold">{LABELS.message}</label><textarea id="message" rows={6} {...register("message")} className={`${base} py-3`} aria-invalid={!!errors.message} />{err("message")}</div>
    {/* Honeypot: hidden from people and assistive tech */}
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label htmlFor="website">Leave this field empty</label><input id="website" tabIndex={-1} autoComplete="off" {...register("website")} /></div>
    <p className="text-sm text-charcoal/65 sm:col-span-2">We use your details only to reply to this enquiry. See our <a href="/legal/privacy" className="font-semibold text-blue underline underline-offset-4">privacy policy</a>.</p>
    {sendError && <p role="alert" className="text-sm font-semibold text-red-700 sm:col-span-2">{sendError}</p>}
    <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-sm bg-blue px-6 font-semibold text-white hover:bg-[#00487d] disabled:cursor-wait disabled:opacity-60 sm:col-span-2 sm:justify-self-start">{status === "sending" ? "Sending…" : "Send message"}</button>
  </form>;
}
