interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
}

const variantStyles = {
  default: "bg-cream text-muted border-border",
  accent: "bg-accent-light text-accent border-accent/20",
  outline: "bg-transparent text-muted border-border",
};

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-medium border rounded-full ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
