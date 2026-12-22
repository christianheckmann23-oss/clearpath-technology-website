/** Custom analytics event names, shared across call sites so the
    same event name is never typo'd two different ways. */
export const AnalyticsEvent = {
  ContactCtaClick: "Contact CTA Click",
  LeadFormSubmit: "Lead Form Submit",
  LeadFormError: "Lead Form Error",
  PhoneClick: "Phone Click",
  EmailClick: "Email Click",
} as const;

export type AnalyticsEventName = (typeof AnalyticsEvent)[keyof typeof AnalyticsEvent];

/** GA4 names for the same events. GA4 wants snake_case, and `generate_lead`
    is its recommended event for a submitted lead form. */
export const gaEventName: Record<AnalyticsEventName, string> = {
  [AnalyticsEvent.ContactCtaClick]: "contact_cta_click",
  [AnalyticsEvent.LeadFormSubmit]: "generate_lead",
  [AnalyticsEvent.LeadFormError]: "lead_form_error",
  [AnalyticsEvent.PhoneClick]: "phone_click",
  [AnalyticsEvent.EmailClick]: "email_click",
};
