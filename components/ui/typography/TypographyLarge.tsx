import { TypographyProps } from "./types"

export const TypographyLarge = ({ children, className, ...props }: TypographyProps) => {
    return (
        <div 
            className={`text-lg font-semibold ${className || ""}`}
            {...props}
        >
            {children}
        </div>
    )
  }
  