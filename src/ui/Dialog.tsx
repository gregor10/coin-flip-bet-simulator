import { useEffect, useRef } from "react";
import { cn } from "@/utils/tw";

const Dialog = function Dialog({
  open,
  onClose,
  children,
  className,
}: TDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className={cn(
        "backdrop:bg-black/50 bg-surface-card rounded-xl p-0 m-auto shadow-lg",
        "open:animate-in open:fade-in open:zoom-in-95",
        className,
      )}
    >
      {children}
    </dialog>
  );
};

export default Dialog;

type TDialogProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
};
