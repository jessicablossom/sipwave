import type { IconProps } from "./types";

export function WaterDropIcon({
  size = 24,
  className = "",
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...props}
    >
      <path
        d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8a6.5 6.5 0 1 0 13 0C18.5 10.2 12 2.5 12 2.5Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      <path
        d="M9.2 14.2c0-1.2 1.4-2.8 2.8-3.8"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}
