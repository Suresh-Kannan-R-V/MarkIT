import { type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../utils/helper";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className={cn(
                    "relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl p-10 ring-1 ring-slate-100 dark:ring-slate-800 animate-in zoom-in-95 duration-300",
                    className
                )}
            >
                <div className="flex items-center justify-between mb-8 px-2">
                    {title && <h3 className="text-xl font-semibold text-slate-900 dark:text-white uppercase tracking-tight">{title}</h3>}
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl text-slate-400 hover:bg-slate-50 dark:text-gray-400 dark:hover:bg-slate-800 transition-all active:scale-90"
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="max-h-[75vh] overflow-y-auto custom-scrollbar px-2">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
}
