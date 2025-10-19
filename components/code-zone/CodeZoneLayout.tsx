import { ReactNode } from "react";
import { CodeZoneSidebar } from "./CodeZoneSidebar";
import { CodeZoneRightSidebar } from "./CodeZoneRightSidebar";

interface CodeZoneLayoutProps {
  children: ReactNode;
}

export const CodeZoneLayout = ({ children }: CodeZoneLayoutProps) => {
  return (
    <div className="dark h-screen overflow-hidden codezone-bg">
      <div className="flex h-full">
        <CodeZoneSidebar />
        <main className="flex-1 border-r border-border overflow-y-auto">
          {children}
        </main>
        <CodeZoneRightSidebar />
      </div>
    </div>
  );
};