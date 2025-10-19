"use client";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MdThumbUp } from "react-icons/md";
import CodePalleteCard from "./codepallet-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BadgeCheck, ThumbsUp } from "lucide-react";
import { CardMenu } from "../general-components/CardMenu";
import { Button } from "../ui/button";
import { RiShareForwardLine } from "react-icons/ri";
import { ActionButton } from "../general-components/ActionButton";
import { FaRegMessage } from "react-icons/fa6";
import { FaMessage } from "react-icons/fa6";
import { IoArrowRedoSharp } from "react-icons/io5";
import { CARD_TYPE, CardProps } from "@/types/front_end";
import { Separator } from "../ui/separator";
import { SimpleEditor } from "../tiptap-templates/simple/simple-editor";
import Link from "next/link";

const CardComponents = (props: CardProps) => {
  const { header, tags, description, content, type, className, _id } = props;
  //console.log();

  const CurrentComponent = ({
    type,
    setOpen,
  }: {
    type: string;
    setOpen: (p: boolean) => void;
  }) => {
    switch (type) {
      case CARD_TYPE.CODE:
        return <CodePalleteCard content={content} />;

      case CARD_TYPE.MATHS:
        return <p> {content}</p>;

      case CARD_TYPE.LATEX:
        return <SimpleEditor editor_content={content} isPost={true} />;

      default:
        break;
    }
  };

  const [open, setOpen] = useState(false);

  return (
    <Card className={`${className}`}>
      <CardHeader>
        <Link href={`/feed/post/${_id}`}>
          <CardTitle>
            <section className="w-full flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div>
                  <span className="flex items-center justify-center gap-2">
                    <h1>BrandTech</h1>
                    <BadgeCheck className="text-aora400" />{" "}
                  </span>
                  <p className="text-xs font-extralight">2 hours ago</p>
                </div>
              </div>

              <CardMenu />
            </section>
          </CardTitle>
        </Link>
        <CardDescription className="px-1">
          <div className="flex flex-1 flex-col justify-start ">
            <h3 className="text-heading4-medium text-light-1">{header}</h3>
            <div className="mt-7 ">{description}</div>
          </div>
        </CardDescription>
      </CardHeader>

      <CardContent className="max-md:w-[100%] px-1 relative ">
        <CurrentComponent setOpen={setOpen} type={type} />
       
      </CardContent>
      <CardFooter className="px-2 w-full">
        <section className="space-1-4 w-full">
          <Separator className="my-5" orientation="horizontal" />
          <div className="flex w-full  items-center gap-7 ">
            <ActionButton
              type={true}
              outLinedIcon={<ThumbsUp className="text-aora500 w-4 h-4" />}
              filedIcon={<MdThumbUp className="text-aora500 w-3 h-3" />}
            />

            <ActionButton
              type={false}
              outLinedIcon={<FaRegMessage className="text-aora500 w-6 h-6" />}
              filedIcon={<FaMessage className="text-aora500 w-6 h-6" />}
            />

            <ActionButton
              type={false}
              outLinedIcon={
                <RiShareForwardLine className="text-aora500 w-6 h-6" />
              }
              filedIcon={<IoArrowRedoSharp className="text-aora500 w-6 h-6" />}
            />
          </div>
        </section>
      </CardFooter>
    </Card>
  );
};

export default CardComponents;
