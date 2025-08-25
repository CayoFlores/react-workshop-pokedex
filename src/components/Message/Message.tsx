import { useEffect, useState } from "react";

type MessageProps = {
  children: React.ReactNode;
  variant?: "error" | "success";
};

export default function Message({ children, variant = "error" }: MessageProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (variant === "success") {
      const timer = setTimeout(() => {
        setVisible(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [variant]);

  if (!visible) return null;
  return <span className={`message ${variant}`}>{children}</span>;
}
