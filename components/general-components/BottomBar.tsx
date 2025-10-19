"use client";

import { Bot, Download, Home, Library, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../button";
import { useIsMobile } from "@/hooks/use-mobile";

function Bottombar() {
  const pathname = usePathname();

  const sidebarLinks = [
    {
      imgURL: Home,
      route: "/feed",
      label: "feed",
    },
    {
      imgURL: MessageCircle,
      route: "/chat",
      label: "chat",
    },
    {
      imgURL: Bot,
      route: "/ai",
      label: "ai",
    },
    {
      imgURL: Library,
      route: "/library",
      label: "Library",
    },
    {
      imgURL: Download,
      route: "/download",
      label: "Downloads",
    },
  ];

  const isMobile = useIsMobile()
  

  return (
    <section className={` ${ pathname.includes("post")  ? "max-md:hidden" : "max-md:flex"}  py-2  items-center justify-between  fixed bottom-0 z-10 w-full rounded-t-3xl bg-glassmorphism p-4 backdrop-blur-lg xs:px-7   border-t-[1px] border-dark-500`}>
      <div className="flex items-center w-full justify-between  px-2">
        {sidebarLinks.map((link) => {
          const isActive =
            (pathname.includes(link.route) && link.route.length > 1) ||
            pathname === link.route;
          let Icon = link.imgURL;
          return (
            <Link
              href={link.route}
              key={link.label}
              className={`rounded-full flex items-center justify-center p-2 ${isActive && "bg-green-700"}`}
            >
              <Button
                size="icon"
                variant="ghost"
                className="text-muted-foreground relative size-8 rounded-full shadow-none"
                aria-label="Open notifications"
              >
                <Icon
                  size={16}
                  className="text-muted-foreground"
                  aria-hidden="true"
                />
                {link.label === "chat" && (
                  <div
                    aria-hidden="true"
                    className="bg-primary absolute top-1 right-1.5 size-3 flex items-center justify-center  text-xs text-white rounded-full"
                  >
                    <p className="text-[8px]">2</p>
                  </div>
                )}
              </Button>

              {isActive && (
                <p className="text-subtle-medium text-light-1 max-sm:hidden">
                  {link.label.split(/\s+/)[0]}
                </p>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Bottombar;
