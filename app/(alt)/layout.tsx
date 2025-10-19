import SideBare from "@/components/sidebare/SideBare";
import { ThemeProvider } from "@/components/providers/NextThemeProvider";
import Bottombar from "@/components/general-components/BottomBar";
import RightSidebar from "@/components/general-components/RightSideBare";

export default function AltLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" >
      <body className="overflow-x-hidden overflow-y-auto ">{children}</body>
    </html>
  );
}
