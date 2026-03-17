import { cn } from "@/utils/tw";

const Button = function Button(props: TButtonProps) {
  const {
    variant = "primary",
    size = "default",
    className,
    disabled,
    ...rest
  } = props;

  return (
    <button
      className={cn(
        "w-full rounded-lg transition-colors cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed pointer-events-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    />
  );
};

export default Button;

const variants = {
  primary:
    "bg-accent hover:bg-accent-hover text-surface font-bold text-sm tracking-wider",
  outline:
    "border-2 border-accent text-accent hover:bg-accent/10 font-bold text-sm tracking-wider",
  ghost:
    "border border-surface-border text-text-muted text-sm hover:border-accent/30",
};

const sizes = {
  default: "py-3.5",
  small: "py-2.5",
};

type TButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: "default" | "small";
};
