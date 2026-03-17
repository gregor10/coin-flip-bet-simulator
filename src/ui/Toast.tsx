import { useEffect } from "react";
import { cn } from "@/utils/tw";
import { X } from "lucide-react";

const Toast = function Toast({
  message,
  open,
  onClose,
  duration = 4000,
}: TToastProps) {
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [open, onClose, duration]);

  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed right-4 top-14 md:top-6 z-50 w-[calc(100vw-30px)] md:w-auto",
        "flex items-center justify-between gap-6 px-4 py-3 rounded-lg",
        "bg-accent border border-accent-hover text-surface",
        "shadow-lg backdrop-blur-sm",
        "animate-slide-in",
      )}
    >
      <span className="text-sm font-medium">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="shrink-0 hover:text-loss/70 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;

type TToastProps = {
  message: string;
  open: boolean;
  onClose: () => void;
  duration?: number;
};
