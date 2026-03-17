import { cn } from "@/utils/tw";

const Table = function Table<T>(props: TTableProps<T>) {
  const { columns, data, className } = props;

  const gridTemplateColumns = columns
    .map((col) => col.width ?? "1fr")
    .join(" ");

  return (
    <div className={cn("w-full", className)}>
      <div
        className="grid pr-3"
        style={{ gridTemplateColumns }}
      >
        {columns.map((col) => (
          <div
            key={String(col.key)}
            className={cn(
              "text-xs text-text-muted font-medium pb-3",
              col.align === "right" ? "text-right" : "text-left",
              col.headerClassName,
            )}
          >
            {col.header}
          </div>
        ))}
      </div>
      <div className="md:max-h-[364px] md:overflow-y-auto md:pr-3 scrollbar-thin">
        {data.map((row, i) => (
          <div
            key={i}
            className="grid border-t border-surface-border hover:bg-surface-border transition-colors text-sm"
            style={{ gridTemplateColumns }}
          >
            {columns.map((col) => (
              <div
                key={String(col.key)}
                className={cn(
                  "py-3",
                  col.align === "right" && "text-right",
                  col.cellClassName,
                  typeof col.cellClassName === "function"
                    ? col.cellClassName(row)
                    : undefined,
                )}
              >
                {col.render
                  ? col.render(row[col.key], row)
                  : String(row[col.key] ?? "")}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Table;

export type TColumn<T> = {
  key: keyof T;
  header: string;
  align?: "left" | "right";
  width?: string;
  headerClassName?: string;
  cellClassName?: string | ((row: T) => string);
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

type TTableProps<T> = {
  columns: TColumn<T>[];
  data: T[];
  className?: string;
};
