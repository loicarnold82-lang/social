"use client";

import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CardSkeleton from "../CardSkeleton";
import Image from "next/image";
import { usePathname } from "next/navigation";

const HomeSkeleton = () => {
  const posts = [1, 5, 7];
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeout(() => {
        setIsLoading(false);
      }, 200);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const pathname = usePathname();

  return (
    <div className="text-white flex relative  min-h-screen w-full lg:py-20 py-10  ">
      <section className="w-3/5 space-y-3 px-2  mt-12 max-md:w-full gap-3 ">
        <h1 className="text-4xl lg:text-7xl font-extrabold text-white opacity-90 mb-8">
          Feed
        </h1>
        <Skeleton className="h-[150px] w-full rounded-md" />
        <div className="space-y-3 ">
          {!isLoading ? (
            posts.map((_, i) => <CardSkeleton key={i} />)
          ) : (
            <div className="flex items-center justify-center py-5 w-full">
              <Image
                src="/assets/icons/loader.svg"
                alt="loader"
                width={30}
                height={30}
                className="animate-spin"
              />
            </div>
          )}
        </div>
      </section>
      <div className="flex-1 py-7 h-full sticky top-0  space-y-4 max-md:hidden">
        <Skeleton className="h-[200px] w-full rounded-md" />
        <Skeleton className="h-[400px] w-full rounded-md" />
      </div>
    </div>
  );
};

export default HomeSkeleton;
