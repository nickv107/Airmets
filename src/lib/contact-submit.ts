import { BUSINESS } from "./legal";

export type ContactRequest = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string;
  consent: true;
};

export type ContactSubmitResult =
  | { status: "success" }
  | { status: "mailto"; mailtoHref: string }
  | { status: "error"; errorMessage: string };

export function buildMailtoLink(payload: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}): string {
  const subject = encodeURIComponent(`Airmets inquiry: ${payload.service}`);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nService: ${payload.service}\n\nProject details:\n${payload.message}`,
  );
  return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
}

export async function submitContact(
  payload: ContactRequest,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmitResult> {
  try {
    const response = await fetchImpl("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = (await response.json().catch(() => ({}))) as {
      error?: string;
      fallback?: boolean;
    };

    if (response.ok) {
      return { status: "success" };
    }

    if (response.status === 503 && result.fallback) {
      return { status: "mailto", mailtoHref: buildMailtoLink(payload) };
    }

    return {
      status: "error",
      errorMessage: result.error ?? "Something went wrong. Please email us directly.",
    };
  } catch {
    return { status: "mailto", mailtoHref: buildMailtoLink(payload) };
  }
}
