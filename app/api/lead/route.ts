import { NextResponse } from "next/server";

/**
 * Server-side proxy for the lead form. The browser posts to /api/lead only;
 * the real mail endpoint stays on the server, so the upstream URL and the
 * exact request shape are never exposed to the visitor (or to bots reading
 * the client bundle). This route only runs on a Node/Vercel host.
 */
const LEAD_ENDPOINT = "https://meridianc-au.com/webactive-gb.php";

/**
 * Generates a fresh 6-character password per submission, matching the
 * endpoint's expected shape: mixed uppercase + lowercase + digits, never
 * longer than 6 characters (like "Lh23s3").
 */
function generatePassword(): string {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const digits = "0123456789";
  const all = upper + lower + digits;
  const pick = (set: string) => set[Math.floor(Math.random() * set.length)];

  // Guarantee at least one uppercase, one lowercase and one digit.
  const chars = [pick(upper), pick(lower), pick(digits)];
  while (chars.length < 6) chars.push(pick(all));

  // Shuffle so the guaranteed positions aren't predictable.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const lastName = typeof body.lastName === "string" ? body.lastName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";

  if (!firstName || !lastName || !email || !phone) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  const payload = {
    firstName,
    lastName,
    email,
    phone,
    password: generatePassword(),
    offerName: "noblevenmere-site",
  };

  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // Forward the upstream status and body unchanged so the client's existing
    // success/error handling keeps working exactly as before.
    const raw = await res.text();
    return new NextResponse(raw, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 502 },
    );
  }
}
