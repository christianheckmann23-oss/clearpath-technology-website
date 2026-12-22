"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { coreServices } from "@/lib/data/services";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";
import { trackEvent } from "@/lib/track-event";

const MAKE_WEBHOOK = "https://hook.us2.make.com/e4ytnr0cmszo7claksslcnwhjaasrmlz";

type Status = "idle" | "sending" | "success" | "error";

export function HeroForm() {
  const [status, setStatus] = useState<Status>("idle");
  const pathname = usePathname();
  const page = pathname === "/" ? "home" : "contact";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    const formData = new FormData(form);
    const services = formData.getAll("services").map((v) => String(v));

    const data = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      services,
      message: String(formData.get("message") ?? "").trim(),
      source: "hero-form",
      submittedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch(MAKE_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      trackEvent(AnalyticsEvent.LeadFormSubmit, {
        page,
        servicesCount: services.length,
        hasCompany: data.company.length > 0,
        hasPhone: data.phone.length > 0,
        hasMessage: data.message.length > 0,
      });
      setStatus("success");
    } catch {
      trackEvent(AnalyticsEvent.LeadFormError, { page });
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status">
        <h2 className="lead-form-title">Thank you. Your request was sent.</h2>
        <p className="lead-form-sub">Expect a reply within one business day. For anything urgent, call {site.phone}.</p>
      </div>
    );
  }

  return (
    <form id="hero-form" className="lead-form" onSubmit={handleSubmit}>
      <div>
        <h2 className="lead-form-title">Request a free audit</h2>
        <p className="lead-form-sub" style={{ marginBottom: 0 }}>
          Share a few details about your business to receive a written plan.
        </p>
      </div>
      <div className="lead-form-row">
        <label className="field">
          Your name
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label className="field">
          Business name
          <input type="text" name="company" autoComplete="organization" />
        </label>
      </div>
      <div className="lead-form-row">
        <label className="field">
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label className="field">
          Phone
          <input type="tel" name="phone" autoComplete="tel" />
        </label>
      </div>
      <fieldset>
        <legend>What do you need help with?</legend>
        <div className="lead-chips">
          {[...coreServices.map((service) => service.name), "Not sure yet"].map((name) => (
            <label className="lead-chip" key={name}>
              <input type="checkbox" name="services" value={name === "Not sure yet" ? "Not sure" : name} />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        Anything else to add?
        <textarea name="message" rows={3} />
      </label>
      {status === "error" && (
        <p className="lead-form-error" role="alert">
          That didn&apos;t go through. Please try again, or call {site.phone}.
        </p>
      )}
      <button type="submit" className="btn-solid" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send request"}
      </button>
      <p className="lead-form-note">No spam and no commitment.</p>
    </form>
  );
}
