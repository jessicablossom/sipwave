import { ImageResponse } from "next/og";
import { ICON_SIZE, OG_IMAGE_ALT, SipMascotBrandArt } from "@/lib/branding";

export const size = { width: ICON_SIZE, height: ICON_SIZE };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <SipMascotBrandArt variant="icon" width={ICON_SIZE} height={ICON_SIZE} />
    ),
    { ...size },
  );
}
