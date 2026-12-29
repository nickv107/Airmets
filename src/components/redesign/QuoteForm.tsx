"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { submitContact } from "@/lib/contact-submit";
import { BUSINESS } from "@/lib/legal";
import { SCOPE_OPTIONS, SHOOTING_OPTIONS, buildQuoteMessage, serviceForShooting } from "@/lib/quote-payload";

type FormStatus = "idle" | "submitting" | "success" | "error" | "mailto";

export function QuoteForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const shooting = String(data.get("shooting") ?? "").trim();
    const address = String(data.get("address") ?? "").trim();
    const date = String(data.get("date") ?? "").trim();
    const scope = String(data.get("scope") ?? "").trim();
    const website = String(data.get("website") ?? "");

    if (!name || !email || !phone || !shooting || !address || !date || !scope) {
      setStatus("error");
      setErrorMessage("All fields are required.");
      return;
    }

    if (!consent) {
      setStatus("error");
      setErrorMessage("Please agree to the Privacy Policy before submitting.");
      return;
    }

    const payload = {
      name,
      email,
      phone,
      service: serviceForShooting(shooting),
      message: buildQuoteMessage({ shooting, address, date, scope }),
      website,
      consent: true as const,
    };

    setStatus("submitting");

    const result = await submitContact(payload);
    if (result.status === "success") {
      setStatus("success");
      form.reset();
      setConsent(false);
      return;
    }
    if (result.status === "mailto") {
      setMailtoHref(result.mailtoHref);
      setStatus("mailto");
      return;
    }
    setStatus("error");
    setErrorMessage(result.errorMessage);
  };

  return (
    <form className="quote-form" aria-label="Quote request" onSubmit={handleSubmit} noValidate>
      {status === "mailto" ? (
        <div className="form-status">
          <h3>Send via Email</h3>
          <p>
            The form could not be delivered just now. Use the button below to send this inquiry from your email
            app.
          </p>
          <a className="btn btn-primary" href={mailtoHref}>
            Open Email App
          </a>
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setStatus("idle");
              setMailtoHref("");
            }}
          >
            Back to form
          </button>
        </div>
      ) : status === "success" ? (
        <div className="form-status">
          <h3>Inquiry Sent</h3>
          <p>Thank you. We&apos;ll respond at the email address you provided, usually within one business day.</p>
          <button type="button" className="text-btn" onClick={() => setStatus("idle")}>
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="field-row">
            <label>
              Name
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="Your name"
                disabled={status === "submitting"}
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                disabled={status === "submitting"}
              />
            </label>
          </div>
          <label>
            Phone
            <input
              required
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              placeholder="555-555-5555"
              disabled={status === "submitting"}
            />
          </label>
          <fieldset disabled={status === "submitting"}>
            <legend>What are we shooting?</legend>
            <div className="seg" role="radiogroup" aria-label="What are we shooting?">
              {SHOOTING_OPTIONS.map((option) => (
                <label key={option.label}>
                  <input
                    type="radio"
                    name="shooting"
                    value={option.label}
                    defaultChecked={option.label === "Real estate"}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Airport or property address
            <input
              required
              name="address"
              autoComplete="street-address"
              placeholder="Address or airport"
              disabled={status === "submitting"}
            />
          </label>
          <div className="field-row">
            <label>
              Preferred date
              <input required name="date" placeholder="Date" disabled={status === "submitting"} />
            </label>
            <fieldset disabled={status === "submitting"}>
              <legend>Scope</legend>
              <div className="seg seg-sm" role="radiogroup" aria-label="Scope">
                {SCOPE_OPTIONS.map((option) => (
                  <label key={option}>
                    <input type="radio" name="scope" value={option} defaultChecked={option === "Exterior"} />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <label className="consent">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              disabled={status === "submitting"}
              required
            />
            <span>
              I understand that {BUSINESS.name} will collect the information I provide to respond to this inquiry
              and deliver requested services, as described in the{" "}
              <Link href="/privacy" className="accent-link">
                Privacy Policy
              </Link>
              . I confirm I am at least 13 years old.
            </span>
          </label>
          {status === "error" && errorMessage ? (
            <p className="form-alert" role="alert">
              {errorMessage}
            </p>
          ) : null}
          <button type="submit" className="btn btn-primary btn-block" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending..." : "Request a quote"}
          </button>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hp"
            aria-hidden="true"
            defaultValue=""
          />
        </>
      )}
    </form>
  );
}
