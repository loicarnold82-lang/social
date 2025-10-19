import React from "react";
import { AppSidebar } from "@/components/sidebare/AppSideBar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ModeToggle } from "../general-components/ThemeProvider";
import TopBar from "../comp-585";
import { CodeZoneRightSidebar } from "../code-zone/CodeZoneRightSidebar";

const SideBare = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
       {/* <header className="flex h-12 border-b-[1px] border-gray-800 mt-[1px] z-50 items-center fixed bg-background  top-0 gap-2 transition-[width,height] w-full ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4 w-full">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <section className="flex flex-1 items-center justify-between">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href="#">
                      Building Your Application
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <div>
                <ModeToggle />
              </div>
            </section>
          </div>
        </header>*/}
        <div className="dark h-screen overflow-hidden codezone-bg">
      <div className="flex h-full">
      
        <main className="flex-1 border-r border-border overflow-y-auto">
          {children}
        </main>
       
      </div>
    </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default SideBare;
