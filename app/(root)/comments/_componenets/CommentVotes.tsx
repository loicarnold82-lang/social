"use client";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";
import { FC, useState } from "react";

const CommentVotes = ({
  commentId,
 // votesAmt,
//  currentVote,
}:{
  commentId:string,
 // votesAmt:number,
 // currentVote:number,
}) => {
  const [votesAmt, setVotesAmt] = useState<number>();
  const [currentVote, setCurrentVote] = useState();

  return (
    <div className="flex gap-1">
      {/* upvote */}
      <Button variant="ghost" aria-label="upvote">
        <ArrowBigUp
          className={cn("h-5 w-5 text-zinc-700", {
            "text-emerald-500 fill-emerald-500": currentVote?.type === "UP",
          })}
        />
      </Button>

      {/* score */}
      <p className="text-center py-2 px-1 font-medium text-xs text-zinc-900">
        {votesAmt}
      </p>

      {/* downvote */}
      <Button
        className={cn({
          "text-emerald-500": currentVote?.type === "DOWN",
        })}
        variant="ghost"
        aria-label="downvote"
      >
        <ArrowBigDown
          className={cn("h-5 w-5 text-zinc-700", {
            "text-red-500 fill-red-500": currentVote?.type === "DOWN",
          })}
        />
      </Button>
    </div>
  );
};

export default CommentVotes;
