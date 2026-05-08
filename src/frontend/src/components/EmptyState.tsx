import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      data-ocid="empty_state"
      className={`flex flex-col items-center justify-center text-center py-16 px-6 gap-4 ${className}`}
    >
      {icon && (
        <div className="text-muted-foreground text-5xl mb-2">{icon}</div>
      )}
      <h3 className="text-foreground font-display text-lg font-semibold">
        {title}
      </h3>
      {description && (
        <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
