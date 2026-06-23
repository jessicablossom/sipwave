import { ImageResponse } from "next/og";
import {
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SipMascotBrandArt,
} from "@/lib/branding";

export const alt = OG_IMAGE_ALT;
export const size = { width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <SipMascotBrandArt
        variant="share"
        width={OG_IMAGE_WIDTH}
        height={OG_IMAGE_HEIGHT}
      />
    ),
    { ...size },
  );
}
