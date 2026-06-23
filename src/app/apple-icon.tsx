import { ImageResponse } from "next/og";
import {
  APPLE_ICON_SIZE,
  SipMascotBrandArt,
} from "@/lib/branding";

export const size = { width: APPLE_ICON_SIZE, height: APPLE_ICON_SIZE };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <SipMascotBrandArt
        variant="icon"
        width={APPLE_ICON_SIZE}
        height={APPLE_ICON_SIZE}
      />
    ),
    { ...size },
  );
}
