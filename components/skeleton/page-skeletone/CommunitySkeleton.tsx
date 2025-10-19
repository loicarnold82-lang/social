"use client";

import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CardSkeleton from "../CardSkeleton";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Hero = ()=>{
    const pathname = usePathname() 

  return(
    <div className="relative lg:px-24  ">
        <div className="flex text-white relative  max-md-flex-col bg-contain bg-no-repeat w-full  h-[400px] flex-col items-center  py-11">
          <Skeleton className="h-full w-full " />
          <div className="absolute left-10 -bottom-16 ">
            <div className="rounded-full p-2 bg-black">
              <Skeleton className="w-44 h-44 rounded-full" />
            </div>
          </div>
        </div>

        <div className="flex items-center max-md:flex-col justify-between max-md:justify-start max-md:gap-3 max-md:pt-20 px-2">
          <div className="flex items-center">
            <div className="text-white space-y-3 lg:pl-56">
              {
                pathname.includes("community") && <h1 className="text-4xl font-bold">Your Community</h1>
              }
              
              <div className="flex gap-2 text-xs">
                <span className="flex items-center gap-1">
                  <p>49M</p> <p>j'aim </p>{" "}
                </span>{" "}
                •{" "}
                <span className="flex gap-1 items-center">
                  <p> 190 </p> <p>followers</p>{" "}
                </span>
              </div>
              <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-12 w-12 rounded-full" />
              </div>
            </div>
          </div>

          <section className="flex gap-2 items-center ">
            <Skeleton className="h-12 w-[100px] rounded-md" />
            <Skeleton className="h-12 w-[100px] rounded-md" />
            <Skeleton className="h-12 w-[100px] rounded-md" />
          </section>
        </div>
      </div>
  )
}

const CommunitySkeleton = () => {
  const posts = [1, 5, 7];
  const [isLoading, setIsLoading] = useState(true);


  return (
    <div className="text-white  w-full lg:py-4 py-0 bg-background ">
       <Hero/>
      <section className="flex gap-3 ">
        <div className="w-1/4 max-md:hidden" />
        <div className="space-y-3 w-2/5 px-2 max-md:w-full">
          {
            posts.map((_, i) => <CardSkeleton key={i} />)
          }
        </div>
        <div className="w-1/4 py-9 max-md:hidden">
          <Skeleton className="h-[300px] w-full rounded-md" />
        </div>
      </section>
    </div>
  );
};

export default CommunitySkeleton;
