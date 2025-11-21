import { TypographyProps } from "./types";
  
export const TypographySmall = ({ children, className, ...props }: TypographyProps) => {
    return (
        <h1 
            className={`text-sm leading-none font-medium ${className || ""}`}
            {...props}
        >
            {children}
        </h1>
    )
}
    