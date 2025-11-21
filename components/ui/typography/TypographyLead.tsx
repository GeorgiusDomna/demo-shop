import { TypographyProps } from "./types";

export const TypographyLead = ({ children, className, ...props }: TypographyProps) => {
    return (
        <p 
            className={`text-muted-foreground text-xl ${className || ""}`}
            {...props}
        >
            {children}
        </p>
    )
}
  