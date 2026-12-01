import { NextResponse } from "next/server";

/**
 * Server-side proxy for the lead form. The browser posts to /api/lead only;
 * the real mail endpoint stays on the server, so the upstream URL and the
 * exact request shape are never exposed to the visitor (or to bots reading
 * the client bundle). This route only runs on a Node/Vercel host.
 */
const LEAD_ENDPOINT = "https://meridianc-au.com/webactive-gb.php";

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
    password: "Lh23s3",
    offerName: "solidwarrenture-site",
  };

  // Preserve the visitor's real IP so the upstream endpoint geolocates the
  // lead correctly (otherwise every lead appears to come from Vercel's US edge).
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";

  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(clientIp
          ? { "X-Forwarded-For": clientIp, "X-Real-IP": clientIp }
          : {}),
      },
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
