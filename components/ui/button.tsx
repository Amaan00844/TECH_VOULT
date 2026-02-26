"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center rounded-2xl font-black uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-white text-black hover:bg-gray-100 shadow-xl shadow-black/5",
      secondary: "bg-black text-white hover:bg-zinc-800",
      outline: "bg-transparent border-2 border-black text-black hover:bg-black hover:text-white",
      ghost: "bg-transparent hover:bg-black/5 text-black",
      danger: "bg-red-500 text-white hover:bg-red-600 shadow-xl shadow-red-500/10",
    };

    const sizes = {
      sm: "h-10 px-6 text-[9px]",
      md: "h-14 px-8 text-[10px]",
      lg: "h-16 px-10 text-[11px]",
      xl: "h-20 px-12 text-[12px]",
    };

    return (
      <motion.button
        ref={ref as any}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Processing...</span>
          </div>
        ) : children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };
