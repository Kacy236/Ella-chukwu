"use client";
import { useState } from "react";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "date" | "textarea" | "select"; options?: string[]; required?: boolean };

export const speakingFields: Field[] = [
  { name: "name", label: "Contact name", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "eventName", label: "Event name", required: true },
  { name: "eventDate", label: "Event date", type: "date" },
  { name: "location", label: "Location" },
  { name: "audience", label: "Audience" },
  { name: "topic", label: "Proposed topic" },
  { name: "format", label: "Format", type: "select", options: ["Keynote presentation", "Conference or summit session", "Panel discussion", "Corporate workshop or training", "Moderated conversation", "Virtual engagement"] },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "message", label: "Message", type: "textarea" },
];

export const contactFields: Field[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "enquiryType", label: "Enquiry type", type: "select", required: true, options: ["Consulting", "Speaking", "Media", "Partnership", "Store Support", "General"] },
  { name: "subject", label: "Subject", required: true },
  { name: "message", label: "Message", type: "textarea", required: true },
];

export default function EnquiryForm({ kind, fields, button }: { kind: "speaking" | "contact"; fields: Field[]; button: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, ...data }) });
      setState(res.ok ? "sent" : "error");
    } catch { setState("error"); }
  }

  if (state === "sent") return <p className="form-note ok" role="status">Thank you. Your enquiry has been sent and Ella’s team will be in touch.</p>;

  return (
    <form className="form" onSubmit={onSubmit}>
      {fields.map((f) => (
        <label key={f.name} className={f.type === "textarea" ? "full" : ""}>
          <span>{f.label}{f.required ? " *" : ""}</span>
          {f.type === "textarea" ? <textarea name={f.name} rows={5} required={f.required} />
            : f.type === "select" ? <select name={f.name} required={f.required} defaultValue=""><option value="" disabled>Select</option>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
            : <input name={f.name} type={f.type ?? "text"} required={f.required} />}
        </label>
      ))}
      <div className="full">
        <button className="btn solid" disabled={state === "sending"}>{state === "sending" ? "Sending…" : button}</button>
        {state === "error" && <p className="form-note err" role="alert">Your enquiry could not be sent. Please check the fields and try again.</p>}
      </div>
    </form>
  );
}
