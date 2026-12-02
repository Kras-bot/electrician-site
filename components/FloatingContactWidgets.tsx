"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Phone, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import EnergyBoltIcon from "@/components/EnergyBoltIcon";
import { phoneHref, phoneNumber, whatsappHref } from "@/data/contact";

const quickReplies = [
  { label: "I need a quote", message: "Hi PowerPro, I need a quote, please." },
  { label: "Emergency callout", message: "Hi PowerPro, I need an emergency callout." },
  { label: "Landlord EICR", message: "Hi PowerPro, I need a landlord EICR." },
];

export default function FloatingContactWidgets() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [lastMessage, setLastMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setReady(true), 500);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function openWhatsApp(text: string) {
    const trimmedMessage = text.trim();
    if (!trimmedMessage) return;

    setLastMessage(trimmedMessage);
    const url = new URL(whatsappHref);
    url.searchParams.set("text", trimmedMessage);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp(message);
  }

  return (
    <>
      <a className="sticky-call" href={phoneHref}>
        <Phone aria-hidden="true" /> Call {phoneNumber}
      </a>
      <div className={`wa-chat nudge${open ? " open" : ""}${ready ? " ready" : ""}`}>
        <div
          id="whatsapp-chat-panel"
          className="wa-panel"
          role="dialog"
          aria-label="Chat with PowerPro on WhatsApp"
          aria-hidden={!open}
        >
          <div className="wa-head">
            <span className="wa-avatar" style={{ color: "var(--red)" }}>
              <EnergyBoltIcon className="bolt" />
              <i className="wa-online" aria-hidden="true" />
            </span>
            <div>
              <strong>PowerPro Contractors</strong>
              <span>Message us on WhatsApp</span>
            </div>
            <button
              className="wa-close"
              type="button"
              aria-label="Close chat"
              onClick={() => {
                setReady(false);
                setOpen(false);
              }}
            >
              ×
            </button>
          </div>
          <div className="wa-body">
            <div className="wa-msg">
              Hi there 👋<br />
              Need an electrician? Choose an option or tell us what you need, and we&apos;ll open WhatsApp.
              <time>PowerPro</time>
            </div>
            {!ready && (
              <div className="wa-typing" aria-label="Chat is loading">
                <i /><i /><i />
              </div>
            )}
            {lastMessage && (
              <div className="wa-msg me">
                {lastMessage}
                <time>Opening WhatsApp…</time>
              </div>
            )}
            <div className="wa-quick">
              {quickReplies.map((reply) => (
                <button
                  key={reply.label}
                  type="button"
                  onClick={() => openWhatsApp(reply.message)}
                >
                  {reply.label}
                </button>
              ))}
            </div>
          </div>
          <form className="wa-form" onSubmit={handleSubmit}>
            <label className="sr" htmlFor="whatsapp-message">Your message</label>
            <input
              id="whatsapp-message"
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Type your message…"
              autoComplete="off"
              required
            />
            <button type="submit" aria-label="Send on WhatsApp">
              <Send aria-hidden="true" />
            </button>
          </form>
          <p className="wa-foot">Opens WhatsApp · {phoneNumber}</p>
        </div>
        <button
          className="wa-bubble"
          type="button"
          aria-label="Chat with PowerPro on WhatsApp"
          aria-expanded={open}
          aria-controls="whatsapp-chat-panel"
          onClick={() => {
            setReady(false);
            setOpen((isOpen) => !isOpen);
          }}
        >
          <FaWhatsapp aria-hidden="true" />
          <span
            className="wa-badge"
            style={{ display: "grid", placeItems: "center", lineHeight: 1 }}
            aria-hidden="true"
          >
            1
          </span>
        </button>
        <span className="wa-tip" aria-hidden="true">Chat with us on WhatsApp</span>
      </div>
    </>
  );
}
