import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "small";
};

export function Button({
  className = "",
  variant = "primary",
  size = "default",
  ...props
}: ButtonProps) {
  const styles = {
    primary: "bg-gold text-navy hover:bg-[#c7a86c] focus-visible:ring-gold",
    secondary: "bg-navy text-white hover:bg-[#173c65] focus-visible:ring-navy",
    outline: "border border-slate-300 bg-white text-navy hover:border-navy hover:bg-slate-50 focus-visible:ring-navy",
    ghost: "bg-transparent text-navy hover:bg-slate-100 focus-visible:ring-navy"
  };
  const sizing = size === "small" ? "min-h-10 px-4 text-sm" : "min-h-12 px-5";

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${sizing} ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
