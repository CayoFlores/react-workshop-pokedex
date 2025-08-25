type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "link";
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
};

export default function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled,
  loading,
}: ButtonProps) {
  const className = variant === "primary" ? "button-primary" : "button-link";

  return (
    <button
      type={type}
      onClick={onClick}
      className={className}
      disabled={disabled || loading}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
