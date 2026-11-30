"use client";

import { useState } from "react";

const DEFAULT_RECIPIENT_EMAIL = "ellastics@gmail.com ";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
  options?: string[];
  required?: boolean;
};

export const speakingFields: Field[] = [
  { name: "name", label: "Contact name", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "eventName", label: "Event name", required: true },
  { name: "eventDate", label: "Event date", type: "date" },
  { name: "location", label: "Location" },
  { name: "audience", label: "Audience" },
  { name: "topic", label: "Proposed topic" },
  {
    name: "format",
    label: "Format",
    type: "select",
    options: [
      "Keynote presentation",
      "Conference or summit session",
      "Panel discussion",
      "Corporate workshop or training",
      "Moderated conversation",
      "Virtual engagement",
    ],
  },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "message", label: "Message", type: "textarea" },
];

export const contactFields: Field[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "organisation", label: "Organisation" },
  {
    name: "enquiryType",
    label: "Enquiry type",
    type: "select",
    required: true,
    options: [
      "Consulting",
      "Speaking",
      "Media",
      "Partnership",
      "Store Support",
      "General",
    ],
  },
  { name: "subject", label: "Subject", required: true },
  { name: "message", label: "Message", type: "textarea", required: true },
];

interface EnquiryFormProps {
  kind: "speaking" | "contact";
  fields: Field[];
  button: string;
  recipientEmail?: string;
  focus?: string;
}

function buildMailtoUrl(
  to: string,
  kind: "speaking" | "contact",
  data: Record<string, FormDataEntryValue>,
  focus?: string
): string {
  const subjectPart =
    typeof data.subject === "string" && data.subject.trim()
      ? data.subject.trim()
      : typeof data.eventName === "string" && data.eventName.trim()
      ? `${data.eventName.trim()} (${kind})`
      : `${kind === "speaking" ? "Speaking Enquiry" : "Website Enquiry"} — Ella Chuku`;

  const lines: string[] = [];
  if (focus) lines.push(`Enquiry Focus: ${focus}`);
  if (typeof data.name === "string" && data.name) lines.push(`Name: ${data.name}`);
  if (typeof data.email === "string" && data.email) lines.push(`Email: ${data.email}`);
  if (typeof data.phone === "string" && data.phone) lines.push(`Phone: ${data.phone}`);
  if (typeof data.organisation === "string" && data.organisation) {
    lines.push(`Organisation: ${data.organisation}`);
  }
  if (typeof data.enquiryType === "string" && data.enquiryType) {
    lines.push(`Enquiry Type: ${data.enquiryType}`);
  }
  if (typeof data.eventName === "string" && data.eventName) {
    lines.push(`Event Name: ${data.eventName}`);
  }
  if (typeof data.eventDate === "string" && data.eventDate) {
    lines.push(`Event Date: ${data.eventDate}`);
  }
  if (typeof data.location === "string" && data.location) {
    lines.push(`Location: ${data.location}`);
  }
  if (typeof data.audience === "string" && data.audience) {
    lines.push(`Audience: ${data.audience}`);
  }
  if (typeof data.format === "string" && data.format) {
    lines.push(`Format: ${data.format}`);
  }
  if (typeof data.topic === "string" && data.topic) {
    lines.push(`Proposed Topic: ${data.topic}`);
  }
  if (typeof data.message === "string" && data.message) {
    lines.push("", "Message:", data.message);
  }

  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
    subjectPart
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export default function EnquiryForm({
  kind,
  fields,
  button,
  recipientEmail = DEFAULT_RECIPIENT_EMAIL,
  focus,
}: EnquiryFormProps) {
  const [mailtoHref, setMailtoHref] = useState<string>("");
  const [prepared, setPrepared] = useState<boolean>(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const url = buildMailtoUrl(recipientEmail, kind, data, focus);
    setMailtoHref(url);
    setPrepared(true);

    if (typeof window !== "undefined") {
      window.location.href = url;
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      {fields.map((f) => (
        <label key={f.name} className={f.type === "textarea" ? "full" : ""}>
          <span>
            {f.label}
            {f.required ? " *" : ""}
          </span>
          {f.type === "textarea" ? (
            <textarea name={f.name} rows={5} required={f.required} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
            />
          )}
        </label>
      ))}
      <div className="full">
        <button type="submit" className="btn solid">
          {button}
        </button>

        {prepared && (
          <p className="form-note ok" role="status">
            Your email draft to {recipientEmail} is ready. If your email app
            didn’t open automatically,{" "}
            <a href={mailtoHref || `mailto:${recipientEmail}`}>
              open mail to {recipientEmail}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}