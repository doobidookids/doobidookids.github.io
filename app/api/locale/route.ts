import { headers } from "next/headers";

export async function GET() {
  const requestHeaders = await headers();
  const country = requestHeaders.get("cf-ipcountry") || requestHeaders.get("x-vercel-ip-country") || "";
  return Response.json({ country: country.toUpperCase() });
}
