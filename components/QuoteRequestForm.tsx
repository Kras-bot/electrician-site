"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type QuoteFormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: QuoteFormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const quoteFormName = "quote-request";

function encodeForm(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

export default function QuoteRequestForm() {
  const [formData, setFormData] = useState<QuoteFormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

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
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: encodeForm({
          "form-name": quoteFormName,
          ...formData,
        }),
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
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          autoComplete="tel"
          className="rounded-sm border border-white/10 bg-background px-4 py-3 font-roboto text-base text-card outline-none transition focus:border-primary"
        />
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
