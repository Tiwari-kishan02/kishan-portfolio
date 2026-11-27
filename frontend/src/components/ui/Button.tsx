"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  disabled?: boolean;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
}

const sizeClasses = {
  sm:  "px-4 py-1.5 text-xs",
  md:  "px-6 py-2.5 text-sm",
  lg:  "px-8 py-3.5 text-base",
};

const variantClasses = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-glow-sm hover:shadow-glow font-semibold",
  outline: "border border-brand-500/60 text-brand-400 hover:bg-brand-500/10 hover:border-brand-400",
  ghost:   "text-slate-400 hover:text-slate-200 hover:bg-white/5",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  onClick,
  href,
  className = "",
  disabled,
  download,
  target,
  rel,
  type = "button",
}: ButtonProps) {
  const base = `inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${sizeClasses[size]} ${variantClasses[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`;

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap:   disabled ? {} : { scale: 0.98 },
  };

  if (href) {
    const isExternal = href.startsWith("http");
    if (isExternal || download) {
      return (
        <motion.a href={href} className={base} download={download} target={target} rel={rel} {...motionProps}>
          {children}
        </motion.a>
      );
    }
    return (
      <motion.div {...motionProps}>
        <Link href={href} className={base}>{children}</Link>
      </motion.div>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} className={base} {...motionProps}>
      {children}
    </motion.button>
  );
}
