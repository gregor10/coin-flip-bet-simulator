import { cn } from "@/utils/tw";

const Switch = function Switch(props: TSwitchProps) {
  const { checked, onChange, disabled, className, label } = props;

  const toggle = (
    <button
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "w-11 h-6 rounded-full relative transition-colors shrink-0",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        checked ? "bg-accent" : "bg-surface-border",
      )}
    >
      <div
        className={cn(
          "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-[left,right]",
          checked ? "right-0.5 left-auto" : "left-0.5 right-auto",
        )}
      />
    </button>
  );

  if (!label) return <div className={className}>{toggle}</div>;

  return (
    <label
      className={cn(
        "inline-flex items-center gap-2 select-none",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <span className="text-sm text-text-muted">{label}</span>
      {toggle}
    </label>
  );
};

export default Switch;

type TSwitchProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  label?: string;
};
