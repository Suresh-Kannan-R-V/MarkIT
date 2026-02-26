import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";
import { cn } from "../../utils/helper"; // Assuming helper exists, or I will use clsx/tailwind-merge directly if not

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "default" | "sm" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", ...props }, ref) => {
        const variants: Record<string, string> = {
            default: "bg-primary-500/90 text-white shadow-xl shadow-primary-500/10 hover:bg-primary-600 hover:-translate-y-0.5 active:scale-95 border-none",
            primary: "bg-primary-500/90 text-white shadow-xl shadow-primary-500/10 hover:bg-primary-600 hover:-translate-y-0.5 active:scale-95 border-none",
            secondary: "bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:-translate-y-0.5 active:scale-95 border border-slate-100 dark:border-slate-700",
            outline: "border border-slate-200 bg-transparent hover:bg-slate-50 text-slate-600 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 active:scale-95",
            ghost: "bg-transparent hover:bg-slate-50 text-slate-500 dark:text-slate-400 dark:hover:bg-slate-900 active:scale-95",
            danger: "bg-rose-500/90 text-white shadow-xl shadow-rose-500/10 hover:bg-rose-600 hover:-translate-y-0.5 active:scale-95 border-none",
        };

        const sizes = {
            default: "h-11 px-8 py-3 rounded-2xl",
            sm: "h-9 px-4 rounded-xl",
            lg: "h-14 px-10 rounded-[1.5rem]",
            icon: "h-11 w-11 rounded-2xl",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center font-plus font-semibold text-[13px] uppercase tracking-widest transition-all duration-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/10 disabled:pointer-events-none disabled:opacity-50",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button };
