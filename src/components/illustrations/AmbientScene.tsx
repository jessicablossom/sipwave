import { SIP_PALETTE, SIP_SEMANTIC } from "@/lib/constants/colors";

export function AmbientScene() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg
        className="animate-blob-drift absolute -left-[10%] top-[8%] h-[42vmin] w-[42vmin] opacity-70"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M120 40c60-30 140 10 180 80s20 160-40 190-150 30-190-50S60 70 120 40Z"
          fill="url(#ambientA)"
        />
        <defs>
          <radialGradient id="ambientA" cx="0" cy="0" r="1" gradientTransform="translate(200 200) scale(200)">
            <stop stopColor={SIP_PALETTE[300]} stopOpacity="0.55" />
            <stop offset="1" stopColor={SIP_PALETTE[300]} stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <svg
        className="animate-blob-drift-reverse absolute -right-[8%] top-[18%] h-[36vmin] w-[36vmin] opacity-60"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M280 60c-50 40-30 120-90 160s-130 20-150-60 40-140 110-130 180 10 130 30Z"
          fill="url(#ambientB)"
        />
        <defs>
          <radialGradient id="ambientB" cx="0" cy="0" r="1" gradientTransform="translate(200 200) scale(180)">
            <stop stopColor={SIP_SEMANTIC.warmGlow} stopOpacity="0.35" />
            <stop offset="1" stopColor={SIP_SEMANTIC.warmGlow} stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <svg
        className="animate-blob-drift absolute bottom-[5%] left-[20%] h-[48vmin] w-[48vmin] opacity-50"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M200 320c-80-20-120-100-70-170s130-90 170-30 10 150-50 190-130 40-50 10Z"
          fill="url(#ambientC)"
        />
        <defs>
          <radialGradient id="ambientC" cx="0" cy="0" r="1" gradientTransform="translate(200 200) scale(220)">
            <stop stopColor={SIP_PALETTE[400]} stopOpacity="0.35" />
            <stop offset="1" stopColor={SIP_PALETTE[400]} stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-sip-200/30 to-transparent" />
    </div>
  );
}
