import { NextResponse } from "next/server";

const DIRECT_DOWNLOAD_URL =
  "https://drive.usercontent.google.com/download?id=1tzisn2Dt453pEWNs-fH-hJUUwkmx7ggk&export=download&confirm=t";

export function GET() {
  return NextResponse.redirect(DIRECT_DOWNLOAD_URL, 302);
}
