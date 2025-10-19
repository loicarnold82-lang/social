"use client";
import React, { useState } from "react";
import CustomeButton from "./CustomeButton";
import Image from "next/image";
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
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import UserAvatar from "./Avatar";
import GroupAvatars from "./GroupAvatars";

const CommunityDrawer = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (p: boolean) => void;
}) => {
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent className="h-auto  ">
        <section className="w-full flex flex-col gap-3 items-center justify-center  px-2">
          <UserAvatar
            src="https://github.com/leerob.png"
            isActive={false}
            styles="w-48  h-48"
            divStyles="my-5 "
          />
          <div className="text-center w-full">
            <h1 className="text-3xl font-semibold">
              c++ programming and coding group
            </h1>
            <h1 className="flex text-xs text-center w-full  gap-1">
              <p>private community </p> • <p> 190M </p> <p>followers</p>{" "}
            </h1>
            <p>created on 24 Dec 2024</p>
          </div>

          <GroupAvatars />
        </section>
        <DrawerFooter>
          <CustomeButton
            text="join"
            type="button"
            customeStyle="bg-aora500 py-2 mt-4 "
            variant="secondary"
            action={() => setOpen(true)}
          />
          {/*<DrawerClose>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>*/}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

const CommunityCard = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className=" flex p-2 bg-card max-md:w-[90%] rounded-md ">
      <CommunityDrawer open={open} setOpen={setOpen} />
      <div className="w-1/4 flex items-center justify-center">
        <Image
          src="/assets/images/profile.png"
          alt=""
          width={47}
          height={47}
          className="rounded-md"
        />
      </div>

      <div className=" flex-1 space-y-3">
        <div>
          <h1>c++ programming and coding group</h1>
          <div className="flex text-xs items-center gap-1">
            <span className="flex items-center gap-1">
              <p>49M</p> <p>j'aim </p>{" "}
            </span>{" "}
            •{" "}
            <span className="flex gap-1 items-center">
              <p> 190 </p> <p>followers</p>{" "}
            </span>
          </div>
        </div>
        <CustomeButton
          text="join"
          type="button"
          customeStyle="bg-aora400 w-full"
          variant="secondary"
          action={() => setOpen(true)}
        />
      </div>
    </div>
  );
};

export default CommunityCard;
