import { ThemeProvider } from "@/components/providers/NextThemeProvider";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
// app/[locale]/client/layout.tsx

import React from "react";
export default async function AuthLayout({
  children,
}: {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}) {

    const session = await auth.api.getSession({
    headers: await headers(),
  });

   if (session) {
    redirect("/dashboard");
  }
  return (
    <html lang="en">
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
            {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
