"use client";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { profileTabs } from "@/constatnts";
import LoadMore from "@/components/general-components/LoadMore";
import CardComponents from "@/components/cards/card-component";
import { CARD_TYPE, CardProps } from "@/types/front_end";
import { Separator } from "@/components/ui/separator";
import CustomeButton from "@/components/general-components/CustomeButton";
import { ArrowDown01Icon } from "lucide-react";

const CurrentTabes = ({
  type,
  posts,
}: {
  type: string;
  posts: CardProps[];
}) => {
  switch (type) {
    case "threads":
      return (
        <section className="space-y-3 relative bg-black flex  pt-10  gap-2">
          <div className="w-1/4 max-md:hidden"></div>
          <div className="space-y-3 px-1 flex flex-col items-center  gap-2 lg:w-2/5 w-full ">
            <LoadMore />
          </div>

          <div className="w-1/4 sticky max-md:hidden top-0 h-screen ">
            <div className="w-full h-[250px] bg-card"></div>
          </div>
        </section>
      );
    case "replies":
      return <section>Replies</section>;

    case "tagged":
      return <section>tagges</section>;
    default:
      null;
      break;
  }
};

const CummunityBody = () => {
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
    
      \\begin{pmatrix*}[r]
       0 & -1 \\
       -1 & 0
    \\end{pmatrix*}
      `,
      tags: "#math #quadratic equations",
    },
  ];
  return (
    <section className="pt-16 bg-card w-full flex items-center justify-center">
      <Tabs
        defaultValue="threads"
        className="w-full flex   items-center  justify-center"
      >
        <div className="mb-10 w-[80%] mt-5 ">
          <Separator orientation="horizontal" />
        </div>

        <div className="flex w-full  items-center justify-around">
          <TabsList className="w-[400px] bg-transparent">
            {profileTabs.map((tab) => (
              <TabsTrigger
                key={tab.label}
                value={tab.value}
                className="flex min-h-[50px] flex-1 items-center gap-3 bg-transparent text-light-2 data-[state=active]:bg-[#0e0e12] data-[state=active]:text-light-2"
              >
                <Image
                  src={tab.icon}
                  alt={tab.label}
                  width={24}
                  height={24}
                  className="object-contain"
                />
                <p className="max-sm:hidden">{tab.label}</p>

                {tab.label === "Threads" && (
                  <p className="ml-1 rounded-sm bg-light-4 px-2 py-1 !text-tiny-medium text-light-2">
                    40
                  </p>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          <CustomeButton
            text=""
            icon={<ArrowDown01Icon />}
            type="button"
            variant="secondary"
            action={() => {}}
          />
        </div>

        {profileTabs.map((tab) => (
          <TabsContent
            key={`content-${tab.label}`}
            value={tab.value}
            className="w-full text-light-1"
          >
            {/* @ts-ignore */}
            <CurrentTabes posts={posts} type={tab.value} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default CummunityBody;
