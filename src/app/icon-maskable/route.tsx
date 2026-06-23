import { ImageResponse } from "next/og";
import { ICON_SIZE, SipMascotBrandArt } from "@/lib/branding";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <SipMascotBrandArt
        variant="maskable"
        width={ICON_SIZE}
        height={ICON_SIZE}
      />
    ),
    { width: ICON_SIZE, height: ICON_SIZE },
  );
}
