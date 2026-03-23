"use client";

import { ChevronDown } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

type QuoteFormState = {
  name: string;
  email: string;
  phoneCode: string;
  phoneLocal: string;
  message: string;
};

const initialState: QuoteFormState = {
  name: "",
  email: "",
  phoneCode: "+44",
  phoneLocal: "",
  message: "",
};

const quoteFormName = "quote-request";
const phoneCodeOptions = [
  { value: "+44", label: "UK (+44)" },
  { value: "+353", label: "Ireland (+353)" },
  { value: "+1", label: "USA / Canada (+1)" },
  { value: "+971", label: "UAE (+971)" },
  { value: "+91", label: "India (+91)" },
];

export default function QuoteRequestForm() {
  const [formData, setFormData] = useState<QuoteFormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const formattedPhone = `${formData.phoneCode} ${formData.phoneLocal.trim()}`.trim();

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setStatusMessage("");

    try {
      const form = event.currentTarget;
      const rawFormData = new FormData(form);
      const encodedFormData = new URLSearchParams();

      rawFormData.forEach((value, key) => {
        if (typeof value === "string") {
          encodedFormData.append(key, value);
        }
      });

      const response = await fetch("/netlify-form-quote.html", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: encodedFormData.toString(),
      });

      if (!response.ok) {
        throw new Error("Quote request failed.");
      }

      setStatus("success");
      setStatusMessage("Quote request sent. We will be in touch shortly.");
      setFormData(initialState);
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your quote request right now."
      );
    }
  };

  return (
    <form
      name={quoteFormName}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="grid gap-5"
    >
      <input type="hidden" name="form-name" value={quoteFormName} />
      <input type="hidden" name="bot-field" />
      <input type="hidden" name="phone" value={formattedPhone} readOnly />

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="font-roboto text-sm font-medium text-background">
            Name
          </span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
            className="rounded-sm border border-white/10 bg-background px-4 py-3 font-roboto text-base text-card outline-none transition focus:border-primary"
          />
        </label>

        <label className="grid gap-2">
          <span className="font-roboto text-sm font-medium text-background">
            Email
          </span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
            className="rounded-sm border border-white/10 bg-background px-4 py-3 font-roboto text-base text-card outline-none transition focus:border-primary"
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="font-roboto text-sm font-medium text-background">
          Phone
        </span>
        <div className="grid gap-3 sm:grid-cols-[10.25rem_minmax(0,1fr)]">
          <div className="relative">
            <select
              value={formData.phoneCode}
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  phoneCode: event.target.value,
                }))
              }
              autoComplete="tel-country-code"
              aria-label="Phone country code"
              className="h-full w-full appearance-none rounded-sm border border-white/10 bg-background px-4 py-3 pr-10 font-roboto text-base text-card outline-none transition focus:border-primary"
            >
              {phoneCodeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-card/60"
              strokeWidth={2}
            />
          </div>

          <input
            type="tel"
            value={formData.phoneLocal}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                phoneLocal: event.target.value,
              }))
            }
            required
            autoComplete="tel-national"
            inputMode="tel"
            pattern="[0-9\s()\-]{6,}"
            title="Please enter at least 6 digits for the phone number."
            placeholder="7932 498216"
            aria-label="Phone number"
            className="rounded-sm border border-white/10 bg-background px-4 py-3 font-roboto text-base text-card outline-none transition focus:border-primary"
          />
        </div>
      </label>

      <label className="grid gap-2">
        <span className="font-roboto text-sm font-medium text-background">
          Message (optional)
        </span>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={7}
          className="rounded-sm border border-white/10 bg-background px-4 py-3 font-roboto text-base text-card outline-none transition focus:border-primary"
          placeholder="Tell us briefly what you need."
        />
      </label>

      <div className="grid gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center rounded-sm bg-primary px-6 py-4 font-russo text-base text-background transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending Enquiry..." : "Submit Enquiry"}
        </button>

        {status !== "idle" ? (
          <p
            className={`font-roboto text-sm ${
              status === "success" ? "text-green-300" : "text-primary"
            }`}
          >
            {statusMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}
