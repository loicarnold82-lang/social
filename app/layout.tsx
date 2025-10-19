import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/providers/theme-provider";
import { CalendarProvider } from "@/components/calendar-context";
import "./globals.css";
import ConvexClientProvider from "@/components/providers/ConvexClientProvider";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import { SettingsProvider } from "@/contexts/SettingsContext";

const fontSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
      <html lang="en" suppressHydrationWarning>
        <ConvexClientProvider>
          <body className={`${fontSans.variable} font-sans antialiased`}>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
            >
              <CalendarProvider>
                
              <SettingsProvider>
                {children}
              </SettingsProvider>
                
                </CalendarProvider>
              <Toaster />
            </ThemeProvider>
          </body>
        </ConvexClientProvider>
      </html>
    
  );
}
