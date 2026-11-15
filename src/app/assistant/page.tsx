import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { PageHeader } from "@/components/ui/section";
import { AssistantChat } from "@/components/assistant/assistant-chat";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.assistant.title, description: t.assistant.subtitle };
}

export default async function AssistantPage() {
  const { t } = await getI18n();
  return (
    <>
      <PageHeader title={t.assistant.title} subtitle={t.assistant.subtitle} />
      <div className="container-page max-w-4xl py-8">
        <AssistantChat />
        <p className="mt-3 text-center text-xs text-ink-subtle">{t.assistant.disclaimer}</p>
      </div>
    </>
  );
}
