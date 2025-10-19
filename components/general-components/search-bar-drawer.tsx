"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "../input";
import { Search, SearchIcon } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import HoverCardDemo from "../comp-364";
import type { Doc, Id } from "../convex/_generated/dataModel";
import { useIsMobile } from "@/hooks/use-mobile";
export function SearchDrawer() {
  const data = useQuery(api.user.listUsers);

  const isMobile = useIsMobile();

  return (
    <Drawer direction="top">
      <DrawerTrigger asChild>
        {isMobile ? (
          <Button
            size="icon"
            variant="ghost"
            className="text-muted-foreground relative size-8 rounded-full shadow-none"
            aria-label="Open notifications"
          >
            <Search size={16} aria-hidden="true" />
          </Button>
        ) : (
          <Button className="" variant="outline">
            <div className="relative">
              <Input
                className="peer h-10 rounded-full  ps-8 pe-2"
                placeholder="Search..."
                type="search"
                disabled
              />
              <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-2 peer-disabled:opacity-50">
                <SearchIcon className="hover:text-aora100" size={16} />
              </div>
            </div>
          </Button>
        )}
      </DrawerTrigger>
      <DrawerContent className="h-[80%] flex flex-col   items-center   ">
        <DrawerHeader className="lg:w-2/3 w-full px-3">
          <div className="relative">
            <Input
              className="peer h-12 rounded-full  ps-8 pe-2"
              placeholder="Search..."
              type="search"
            />
            <div className="text-muted-foreground/80 cursor-pointer hover:text-aora100 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-2 peer-disabled:opacity-50">
              <SearchIcon
                className="hover:text-aora100 cursor-pointer"
                size={20}
              />
            </div>
          </div>
        </DrawerHeader>

        <div className="max-md:w-full grid grid-cols-4 max-md:grid-cols-2 gap-4 w-2/3">
          {data?.map((user: Doc<"users">) => (
            <HoverCardDemo
              username={user?.name}
              img={user.image}
              email={user?.email}
            />
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
