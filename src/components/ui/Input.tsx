import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../utils/helper";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    label?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, error, label, ...props }, ref) => {
        return (
            <div className="w-full space-y-1.5">
                {label && (
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-[0.2em] px-1">
                        {label}
                    </label>
                )}
                <input
                    type={type}
                    className={cn(
                        "flex h-11 w-full rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm px-4 py-2 text-[13px] font-medium text-slate-700 placeholder:text-slate-300 placeholder:uppercase placeholder:text-[9px] placeholder:tracking-[0.2em] focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500/30 transition-all disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200",
                        error && "border-rose-300 focus:ring-rose-500/5 focus:border-rose-400",
                        className
                    )}
                    ref={ref}
                    {...props}
                />
                {error && <p className="mt-1 text-[10px] font-medium text-rose-500 uppercase tracking-wide px-1">{error}</p>}
            </div>
        );
    }
);

Input.displayName = "Input";

export { Input };
