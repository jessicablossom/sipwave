import { ImageResponse } from "next/og";
import { SIP_PALETTE, SIP_RGBA } from "@/lib/constants/colors";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(145deg, ${SIP_PALETTE[200]} 0%, ${SIP_PALETTE[400]} 45%, ${SIP_PALETTE[500]} 100%)`,
          borderRadius: 112,
        }}
      >
        <div
          style={{
            width: 220,
            height: 280,
            marginTop: -40,
            background: `linear-gradient(180deg, ${SIP_PALETTE[100]} 0%, ${SIP_PALETTE[300]} 40%, ${SIP_PALETTE[600]} 100%)`,
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            boxShadow: `0 24px 48px ${SIP_RGBA.shadowBrandSm}`,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
