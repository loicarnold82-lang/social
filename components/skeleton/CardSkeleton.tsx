import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SkeletonDemo() {
  return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="flex flex-1 flex-col space-y-3">
      <Skeleton className="h-[325px] w-full rounded-xl" />
    </div>
  );
}

export function TextSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />

      <Skeleton className="h-4 w-[200px]" />
    </div>
  );
}

const CardSkeleton = () => {
  return (
    <Card className="mt-5 bg-transparent  space-y-2.5">
      {/******* card header********** */}
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <SkeletonDemo />
          <div />
        </CardTitle>
        <CardDescription />
      </CardHeader>
      {/******* card content********** */}
      <CardContent>
        <TextSkeleton />
      </CardContent>
      {/******* card footer********** */}
      <CardFooter className="w-full">
        <SkeletonCard />
      </CardFooter>
    </Card>
  );
};

export default CardSkeleton;
