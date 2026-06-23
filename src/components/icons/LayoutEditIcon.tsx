import type { IconProps } from "./types";

export function LayoutEditIcon({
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
      <rect
        x="4"
        y="5"
        width="16"
        height="5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="4"
        y="14"
        width="16"
        height="5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="8" cy="7.5" r="1.1" fill="currentColor" />
      <circle cx="8" cy="16.5" r="1.1" fill="currentColor" />
    </svg>
  );
}
