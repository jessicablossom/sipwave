import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  GLASS_BUTTON_GHOST_CLASSES,
  GLASS_BUTTON_PRIMARY_CLASSES,
  GLASS_BUTTON_SECONDARY_CLASSES,
} from "@/lib/constants/theme";

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variantClasses = {
  primary: GLASS_BUTTON_PRIMARY_CLASSES,
  secondary: GLASS_BUTTON_SECONDARY_CLASSES,
  ghost: GLASS_BUTTON_GHOST_CLASSES,
};

const sizeClasses = {
  sm: "px-3.5 py-2 text-sm rounded-xl",
  md: "px-5 py-3 text-base rounded-2xl",
  lg: "px-6 py-3.5 text-lg rounded-2xl",
};

export function GlassButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: GlassButtonProps) {
  return (
    <button
      type="button"
      className={`border font-semibold transition-all duration-200 ease-out hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
