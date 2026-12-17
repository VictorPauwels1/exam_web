import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "danger";
};

const variants = {
  primary: "bg-slate-900 text-white hover:bg-slate-700",
  danger: "border border-red-300 bg-white text-red-700 hover:bg-red-50",
};

export default function Button({
  variant = "primary",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${variants[variant]} ${className ?? ""}`}
      {...rest}
    />
  );
}
