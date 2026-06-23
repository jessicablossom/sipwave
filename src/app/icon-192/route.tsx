import { ImageResponse } from "next/og";
import { ICON_SIZE_192, SipMascotBrandArt } from "@/lib/branding";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <SipMascotBrandArt
        variant="icon"
        width={ICON_SIZE_192}
        height={ICON_SIZE_192}
      />
    ),
    { width: ICON_SIZE_192, height: ICON_SIZE_192 },
  );
}
