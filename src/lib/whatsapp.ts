/** Pre-filled WhatsApp inquiry text, shared by the live builder and the form fallback. */

export type InquiryDetails = {
  name?: string;
  service?: string;
  location?: string;
  details?: string;
};

const MAX_LENGTH = 900;

export function buildWhatsAppMessage({
  name,
  service,
  location,
  details,
}: InquiryDetails): string {
  const lines = ["Hello LASER Electricals, I would like a site inspection and quote."];
  if (name?.trim()) lines.push(`Name: ${name.trim()}`);
  if (service?.trim()) lines.push(`Service: ${service.trim()}`);
  if (location?.trim()) lines.push(`Site location: ${location.trim()}`);
  if (details?.trim()) lines.push(`Details: ${details.trim()}`);
  const text = lines.join("\n");
  return text.length > MAX_LENGTH ? `${text.slice(0, MAX_LENGTH - 1)}…` : text;
}
