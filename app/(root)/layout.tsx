import TopBar from "@/components/comp-585";
import Bottombar from "@/components/general-components/BottomBar";
import { ThemeProvider } from "@/components/providers/NextThemeProvider";
import SideBare from "@/components/sidebare/SideBare";
import { GlobalContext } from "@/context/AppContext";
// app/[locale]/client/layout.tsx

import React from "react";
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="overflow-x-hidden overflow-y-auto">
         <SideBare>
          {/*<TopBar />*/}
            <div className="flex items-center justify-center">
              <main className="w-3/5 max-md:w-full px-1">
                  {children}
              </main>

              <section className="flex-1 relative max-md:hidden">
                 
                </section>
            </div>
            {/*<Bottombar />*/}
          </SideBare>
        

        
      </body>
    </html>
  );
}
