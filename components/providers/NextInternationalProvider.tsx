

import { I18nProviderClient } from "@/app/locales/client";
import React from "react";

// If you are using Next.js < 15, you don't need to await `params`:
// export default function SubLayout({ params: { locale }, children }: { params: { locale: string }, children: ReactElement }) {
export default async function NextInternationalProvider({
  params,
  children,
}: {
  params: Promise<{ locale: string }>;
  children:  React.ReactNode;
}) {
  const { locale } = await params;

  return <I18nProviderClient locale={locale}>{children}</I18nProviderClient>;
}
