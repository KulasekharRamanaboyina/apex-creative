/**
 * Sends a contact enquiry to the Google Apps Script web app that appends it
 * to the enquiries sheet (see scripts/contact-form-apps-script.gs).
 *
 * The body is form-encoded so the browser sends a "simple" request with no
 * CORS preflight, which Apps Script can't answer.
 */
export interface Enquiry {
  name: string;
  company: string;
  email: string;
  interests: string[];
  message: string;
  /** Honeypot: must stay empty. */
  website: string;
}

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  if (!ENDPOINT) {
    throw new Error('NEXT_PUBLIC_CONTACT_ENDPOINT is not set, so the contact form has nowhere to send to.');
  }

  const body = new URLSearchParams({
    name: enquiry.name,
    company: enquiry.company,
    email: enquiry.email,
    interests: enquiry.interests.join(', '),
    message: enquiry.message,
    website: enquiry.website,
    page: window.location.href,
  });

  const res = await fetch(ENDPOINT, { method: 'POST', body });
  if (!res.ok) throw new Error(`Contact endpoint answered ${res.status}`);
  const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!data?.ok) throw new Error(data?.error || 'Contact endpoint did not confirm the enquiry');
}
