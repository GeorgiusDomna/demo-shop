import { TypographyMuted } from "./ui/typography/TypographyMuted"
import { TypographySmall } from "./ui/typography/TypographySmall"

interface ProductInfoProps {
    label: string;
    text: string;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ label, text }) => {

    return (
        <div className="flex items-center gap-3">
            <TypographyMuted>{label}:</TypographyMuted>
            <TypographySmall>{text}</TypographySmall>
        </div>
    )
}