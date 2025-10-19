"use client"
import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { Loader2Icon } from "lucide-react";
import Loader from "./Loader";

type CustomeButtonProp = {
  isLoading?: boolean;
  type: "button" | "submit" | "reset" | undefined;
  text: string;
  customeStyle?: string;
  icon?: React.ReactNode;
  variant:
    | "outline"
    | "link"
    | "default"
    | "destructive"
    | "secondary"
    | "ghost"
    | null
    | undefined;
  action?: () => Promise<void  | null> | void | null ;
  img?: string;
};

const CustomeButton = ({
  isLoading,
  type,
  text,
  customeStyle,
  icon,
  variant = "outline",
  action,
  img,
}: CustomeButtonProp) => {
  return (
    <Button
      type={type}
      variant={variant}
      className={` ${customeStyle}`}
      disabled={isLoading}
      onClick={() => action()!}
    >
      {icon && icon}
      {img && <Image src={img} alt={img + "-alt"} width={20} height={20} />}
      {text}

      {isLoading && (
       <Loader/>
      )}
    </Button>
  );
};

export default CustomeButton;
