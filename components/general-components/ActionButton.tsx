import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";

type StatCardProps = {
  count?: number;
  filedIcon: React.ReactNode;
  outLinedIcon: React.ReactNode;
  handleAction?: () => Promise<void>;
  type: boolean;
};

export const ActionButton = ({
  count = 0,
  type,
  filedIcon,
  outLinedIcon,
}: StatCardProps) => {

  return (
    <Button
      variant="ghost"
      className=" bg-transparent rounded-lg w-20 gap-2 border-0   px-2 py-2 flex items-center justify-center"
    >
      <div>{type ? filedIcon : outLinedIcon}</div>{" "}
      <h2 className="text-32-bold text-foreground">{count}</h2>
    </Button>
  )
};
