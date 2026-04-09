import { TypographyH1, TypographyP } from "@/shared/ui/typography";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <TypographyH1>404</TypographyH1>
      <TypographyP className="text-secondary">Что-то пошло не так, перезагрузите страницу</TypographyP>
    </div>
  );
}
