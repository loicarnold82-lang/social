"use client"
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { faker } from "@faker-js/faker";
import { Book, FilePlus2Icon, Filter, Search } from "lucide-react";
import { IoFilter } from "react-icons/io5";
import { PiDotsThreeOutlineBold } from "react-icons/pi";
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DrawerComponent from "../general-components/Drawer";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import usePresence from "@convex-dev/presence/react";
import FacePile from "@convex-dev/presence/facepile";
export function ActionMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <span>
          <IoFilter className="w-7 h-7 text-aora300 cursor-pointer " />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Keyboard shortcuts
            <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const LeftChatColumn = () => {
  const generateUser = () => {
    const first_name = faker.person.firstName();
    const last_name = faker.person.lastName();
    return {
      id: faker.string.uuid(),
      avatar_url: faker.image.avatar(),
      user_name: first_name + "" + last_name,
      bio: faker.person.bio(),
      text: faker.lorem.sentence(),
    };
  };

  const getGenerateusers = () => {
    return new Array(Math.floor(Math.random() * 7))
      .fill(null)
      .map(() => generateUser());
  };

  const user = useQuery(api.user.currentUser)
  const presenceState = usePresence(api.presence, "my-chat-room", user?._id!);
  //const users = getGenerateusers();

  console.log("ONLINE USERS :", presenceState)
  const conversations = useQuery(api.conversations.get);
  return (
    <div>
      <div className="flex max-md:hidden items-center my-2 justify-between py-2 px-2">
        <h1 className="text-2xl  font-bold">Chats</h1>
        <div className="flex items-center justify-center gap-4">
          <span>
            <IoFilter className="w-7 h-7 text-aora300 cursor-pointer " />
          </span>
        </div>
      </div>

      <div className=" hidden max-md:flex items-center my-2 justify-between py-2 px-2">
        <span className="rounded-full p-3 bg-dark-400">
          <PiDotsThreeOutlineBold />
        </span>
        <div className="flex items-center justify-center gap-4">
          <ActionMenu />
          <DrawerComponent />
        </div>
      </div>

      <h1 className="text-2xl hidden max-md:block font-bold">Chats</h1>

      <div className="flex px-3 rounded-full my-3 py-2items-center bg-dark-400 flex-row-reverse gap-2 w-[98%]">
        <input
          className="w-full outline-none border-0 *: text-sm font-serif  py-2 "
          type="search"
          placeholder="search.."
        />
        <Search className="w-5 h-5 text-aora100" />
      </div>

      <div className="w-full space-y-3">
        {conversations?.map((u) => (
          <div
            key={u?.otherMember?._id}
            className="w-full flex hover:bg-dark-400 hover:bg-opacity-5 hover:cursor-pointer px-2 py-2 rounded-md  items-center"
          >
            <Avatar>
              <AvatarImage
                src={u.otherMember?.image}
                className="w-12 h-12 relative"
                alt="@shadcn"
              />
              <AvatarFallback>{u?.otherMember?.name?.charAt(0)}</AvatarFallback>
              <span className="w-2 h-2 rounded-full text-aora100 absolute bottom-0 -right-1" />
            </Avatar>
            <div className="w-full truncate px-3">
              <p className="text-sm ">{u?.otherMember?.name} </p>
              <p className="   text-xs text-white/25">yo </p>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftChatColumn;
