import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TypographyH1 } from "@/components/ui/typography/TypographyH1";
import { TypographyLead } from "@/components/ui/typography/TypographyLead";

const Page = () => {

    return (
        <div className="flex items-center h-[70vh]">
            <div className="flex flex-col gap-6">
                <div>
                    <TypographyH1 className="text-[42px]">404</TypographyH1>
                    <TypographyLead>
                        Страница не найдена 
                    </TypographyLead>
                </div>
                <Button asChild>
                    <Link href="/products">Перейти на главную</Link>
                </Button>
            </div>
        </div>
    )
}

export default Page;