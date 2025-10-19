"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import CardComponents from "../cards/card-component";
import { CARD_TYPE } from "@/types/front_end";
import { usePaginatedQuery, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import { useAppContext } from "@/context/AppContext";
const LoadMore = () => {
  const { ref, inView, entry } = useInView({
    /* Optional options */
    threshold: 0,
  });

const user = useQuery(api.user.currentUser);
  const { results, status, loadMore } = usePaginatedQuery(
    api.posts.listWithExtraArg,
    { author: user?._id! },
    { initialNumItems: 1 },
  );

   console.log("THSES ARE ALL THE POSTS:", results);
  useEffect(() => {
    if (inView && status === "CanLoadMore") {
      loadMore(5);
    }
  }, [inView, status]);
  return (
    <section className="w-full ">
      <section className="space-y-3">
        {
         results?.map((data: Doc<"posts">) => (
          <CardComponents
            key={data.user_id}
            _id={data._id}
            header={data?.title!}
            type={data.content_type}
            content={data.main_content}
            tags={"no tag"}
            description={data.description!}
            className=" px-2  w-full"
          />
        ))
      }
      </section>

      {status === "CanLoadMore" && (
        <div ref={ref} className="flex items-center justify-center py-5 w-full">
          <Image
            src="/assets/icons/loader.svg"
            alt="loader"
            width={30}
            height={30}
            className="animate-spin"
          />
        </div>
      )}

      {status === "LoadingMore" && (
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
    </section>
  );
};

export default LoadMore;
