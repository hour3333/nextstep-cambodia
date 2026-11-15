import { getI18n } from "@/lib/i18n/server";
import { ButtonLink } from "@/components/ui/button";

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-sm font-semibold text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{t.common.notFoundTitle}</h1>
      <p className="mt-3 text-ink-muted">{t.common.notFoundBody}</p>
      <ButtonLink href="/" className="mt-8">
        {t.common.backHome}
      </ButtonLink>
    </div>
  );
}
