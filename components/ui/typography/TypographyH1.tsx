import { TypographyProps } from "./types";

export const TypographyH1 = ({ children, className, ...props }: TypographyProps) => {
  return (
    <h1 
      className={`scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance ${className || ""}`}
      {...props}
    >
      {children}
    </h1>
  )
}
  