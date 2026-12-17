import { countries } from "./countries";

/**
 * Builds the registration lead payload sent by the register form. Kept as a
 * pure function so the exact JSON the form submits can be dry-run tested
 * without hitting the real endpoint.
 *
 * Campaign fields (client requirement):
 * - custom1: visitor's domain (window.location.hostname)
 * - custom2: exact page URL the visitor submitted from (window.location.href)
 * - custom3: "a"
 *
 * Both are read at submit time (the form passes window.location inside its
 * submit handler), never at module load.
 */
export function buildRegisterPayload(
  data: {
    first_name: unknown;
    last_name: unknown;
    email: unknown;
    phone: unknown;
    country_code?: unknown;
  },
  location: { hostname: string; href: string },
) {
  const countryCode = String(data.country_code ?? "").toUpperCase();
  const dial = countries.find((c) => c.code === countryCode)?.dial ?? "";
  const rawPhone = String(data.phone ?? "").trim();
  const phone = rawPhone.startsWith("+")
    ? rawPhone
    : `${dial}${rawPhone.replace(/^0+/, "")}`;

  return {
    firstName: String(data.first_name ?? ""),
    lastName: String(data.last_name ?? ""),
    email: String(data.email ?? ""),
    phone,
    offerName: "solidwarrenture-site",
    custom1: location.hostname,
    custom2: location.href,
    custom3: "a",
  };
}
