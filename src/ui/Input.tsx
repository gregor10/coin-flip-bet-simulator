import { cn } from "@/utils/tw";

const Input = function Input(props: TInputProps) {
  const { className, size = "default", ...rest } = props;

  return (
    <div
      className={cn(
        "flex items-center bg-surface-input border border-surface-border rounded-lg px-3 focus-within:border-accent/20 transition-colors",
        sizes[size],
      )}
    >
      <input
        className={cn(
          "w-full bg-transparent text-base md:text-sm font-semibold outline-none placeholder:text-text-muted",
          "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
          className,
        )}
        {...rest}
      />
    </div>
  );
};

export default Input;

const sizes = {
  default: "py-2.5",
  small: "py-2",
};

type TInputProps = Omit<React.ComponentProps<"input">, "size"> & {
  size?: "default" | "small";
};
