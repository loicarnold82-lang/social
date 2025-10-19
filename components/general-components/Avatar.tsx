import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const UserAvatar = ({
  isActive,
  styles='w-6 h-6',
  src,
  divStyles
}: {
  divStyles?:string
  isActive: boolean;
  styles: string;
  src?:string
}) => {
  return (
    <button
      className={`rounded-full px-1 ${divStyles}  py-1 flex items-center justify-center border-3 w-auto h-auto ${isActive ? "border-aora100" : "border-gray-400"} `}
    >
      <Avatar className={styles}>
        <AvatarImage src={src ? src : "https://github.com/shadcn.png"} />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </button>
  );
};

export default UserAvatar
