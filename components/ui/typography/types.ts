import { HTMLAttributes, ReactNode } from "react";

export interface TypographyProps extends HTMLAttributes<HTMLParagraphElement> {
    children: ReactNode;
  }