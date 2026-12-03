"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const formName = "quote-request";
const services = [
  "EICR landlord inspection",
  "Consumer unit changes",
  "Rewires",
  "EV charger installation",
  "PAT testing",
  "Fault finding and repairs",
  "Electrical installation",
  "Garden and external power",
  "CCTV",
  "Emergency lighting and smoke alarms",
  "Emergency callout",
  "Other / not sure",
];

type QuoteRequestFormProps = {
  town?: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
};

export default function QuoteRequestForm({
  town = "Luton",
  title = "Get a free quote",
  subtitle = "Tell us a little about the work. We'll call you back, usually within the hour.",
  submitLabel = "Request a free quote",
}: QuoteRequestFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    const form = event.currentTarget;
    const values = new FormData(form);
    values.set("page-location", town);
    const encoded = new URLSearchParams();
    values.forEach((value, key) => {
      if (typeof value === "string") encoded.append(key, value);
    });

    try {
      const response = await fetch("/netlify-form-quote.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
      if (!response.ok) throw new Error("We couldn't send your request. Please call us or try again.");
      setStatus("success");
      setMessage("Thanks — your enquiry has been sent. PowerPro will be in touch shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Your enquiry could not be sent just now. Please call 07932 498216 or try again.");
    }
  }

  return (
    <div className={`quote ${status === "success" ? "done" : ""}`} id="quote">
      {status === "success" ? (
        <div className="sent" role="status" aria-live="polite">
          <CheckCircle2 aria-hidden="true" />
          <h2>Thank you</h2>
          <p>{message}</p>
          <button className="btn btn-dark" type="button" onClick={() => setStatus("idle")}>Send another enquiry</button>
        </div>
      ) : (
        <>
          <h2>{title}</h2>
          <p className="sub">{subtitle}</p>
          <form className="quote-form" name={formName} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value={formName}/>
            <div className="hp" aria-hidden="true" hidden><label>Leave this blank<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></div>
            <div className="field">
              <label htmlFor={`quote-name-${town.replace(/\W/g, "-")}`}>Name</label>
              <input id={`quote-name-${town.replace(/\W/g, "-")}`} name="name" type="text" autoComplete="name" required/>
            </div>
            <div className="row2">
              <div className="field">
                <label htmlFor={`quote-phone-${town.replace(/\W/g, "-")}`}>Phone</label>
                <input id={`quote-phone-${town.replace(/\W/g, "-")}`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required/>
              </div>
              <div className="field">
                <label htmlFor={`quote-postcode-${town.replace(/\W/g, "-")}`}>Postcode <em>(optional)</em></label>
                <input id={`quote-postcode-${town.replace(/\W/g, "-")}`} name="postcode" autoComplete="postal-code"/>
              </div>
            </div>
            <div className="field">
              <label htmlFor={`quote-service-${town.replace(/\W/g, "-")}`}>Service</label>
              <select id={`quote-service-${town.replace(/\W/g, "-")}`} name="service" defaultValue="" required>
                <option value="" disabled>Choose a service</option>
                {services.map((service) => <option key={service} value={service}>{service}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor={`quote-details-${town.replace(/\W/g, "-")}`}>Job details <em>(optional)</em></label>
              <textarea id={`quote-details-${town.replace(/\W/g, "-")}`} name="message" rows={3}/>
            </div>
            <button className="btn btn-red" type="submit" disabled={status === "submitting"}>
              <Send aria-hidden="true"/>              {status === "submitting" ? "Sending enquiry…" : submitLabel}
            </button>
            <p className="fine">No obligation. Prefer to talk? Call <a href="tel:+447932498216">07932 498216</a>.</p>
            {status === "error" ? <p className="form-error" role="alert">{message}</p> : null}
          </form>
        </>
      )}
    </div>
  );
}
