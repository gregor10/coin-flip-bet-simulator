import { cn } from "@/utils/tw";

const tabVariants = {
  default: {
    button: "py-2 text-sm font-semibold rounded-md",
    active: "bg-accent text-surface",
    inactive: "text-text-muted hover:text-text",
  },
  pill: {
    button: "px-3 py-1 text-xs font-semibold rounded-full",
    active: "bg-accent text-surface",
    inactive: "bg-surface text-text-muted hover:text-text",
  },
};

const Tabs = function Tabs<T extends string>(props: TTabsProps<T>) {
  const {
    items,
    value,
    onChange,
    disabled,
    variant = "default",
    className,
  } = props;
  const styles = tabVariants[variant];

  return (
    <div
      className={cn(
        "flex gap-1",
        disabled && "opacity-50 pointer-events-none",
        className,
      )}
    >
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onChange?.(item)}
          className={cn(
            styles.button,
            "transition-colors cursor-pointer",
            item === value ? styles.active : styles.inactive,
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Tabs;

type TTabsProps<T extends string> = {
  items: readonly T[];
  value: T;
  onChange?: (value: T) => void;
  disabled?: boolean;
  variant?: keyof typeof tabVariants;
  className?: string;
};
