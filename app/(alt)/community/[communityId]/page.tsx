"use client";
import CardComponents from "@/components/cards/card-component";
import UserAvatar from "@/components/general-components/Avatar";
import CustomeButton from "@/components/general-components/CustomeButton";
import { FeedPost } from "@/components/general-components/FeedPost";
import CardSkeleton from "@/components/skeleton/CardSkeleton";
import { CARD_TYPE } from "@/types/front_end";
import { ArrowDown01Icon, Loader2, MessageCircle } from "lucide-react";
import Image from "next/image";
import { FaPeopleGroup } from "react-icons/fa6";
import CummunityBody from "../_community/CommunityBody";
import { Separator } from "@radix-ui/react-separator";
import GroupAvatars from "@/components/general-components/GroupAvatars";
const Community = () => {
  const posts = [
    {
      header: " Typescript usefull advanced types",
      description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
              cum facilis iure a itaque atque enim ab obcaecati, temporibus
              pariatur vero sit nostrum dolor quia eligendi ipsum accusamus.
              Delectus, sit doloremque dolorum soluta est veniam deleniti
              doloribus magnam ea quam pariatur et. Repellendus, accusamus
              tenetur?`,
      type: CARD_TYPE.CODE,
      content: `
    import { GalleryVerticalEnd } from "lucide-react"

import { LoginForm } from "@/components/forms/LoginForm"

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Acme Inc.
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="/placeholder.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  )
}
`,
      tags: "# typescript",
    },
    {
      header: " Solving the quadratic equations ",
      description: `the follow demonstate how to solve quadrtic equations by completing the squares`,
      type: CARD_TYPE.MATHS,
      content: `
  Given the quadratic equation:
  $$ ax^2 + bx + c = 0 $$

  The solution is given by the quadratic formula:
  $$ x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} $$

  Let the discriminant be:
  $$ \\Delta = b^2 - 4ac $$

   If \\( \\Delta > 0 \\), two distinct real roots. \\\\
  \\textbf{Case 2:} If \\( \\Delta = 0 \\), one real repeated root. \\\\
  \\textbf{Case 3:} If \\( \\Delta < 0 \\), two complex conjugate roots:  
  $$ x = \\frac{-b}{2a} \\pm \\frac{i\\sqrt{|\\Delta|}}{2a} $$
  `,
      tags: "#math #quadratic equations",
    },
  ];

  const HomeBackground = "/assets/images/profile.png";
  return (
    <div className="text-white  w-full py-20 ">
    <h1>
      
    </h1>
        

        <div className="flex items-center max-md:pt-24 max-md:items-start w-full justify-between gap-4 max-md:flex-col  px-2">
         
          <section className="flex gap-2 items-center ">
            <CustomeButton
              icon={<FaPeopleGroup className="w-6 h-6" />}
              text="Follow"
              type="button"
              customeStyle="bg-aora100/70 flex-1"
              variant="secondary"
              action={() => {}}
            />
            <CustomeButton
              icon={<MessageCircle />}
              text="Message"
              customeStyle=" flex-1"
              type="button"
              variant="secondary"
              action={() => {}}
            />
            <CustomeButton
              text=""
              icon={<ArrowDown01Icon />}
              type="button"
              variant="secondary"
              action={() => {}}
            />
          </section>
        </div>
     
      <CummunityBody />
      <div className="h-screen w-full"/>
    </div>
  );
};

export default Community;
