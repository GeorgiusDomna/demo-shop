import { TypographyProps } from "./types";

export const TypographyMuted = ({ children, className, ...props }: TypographyProps) => {
  return (
    <p
      className={`text-muted-foreground text-sm ${className || ""}`}
      {...props}
    >
      {children}
    </p>
  );
}