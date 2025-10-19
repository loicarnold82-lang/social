"use client"
import CodePalleteCard from "@/components/cards/codepallet-card";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import { CARD_TYPE } from "@/types/front_end";
import { useQuery } from "convex/react";

 export const CurrentComponent = ({
    post_id
  }: {
   
    post_id:Id<"posts">
  }) => {

    const singlePost = useQuery(api.posts.singlePost,{id:post_id}) as Doc<"posts">

    console.log("THIS IS SINGLE POST:",singlePost)

    switch (singlePost?.content_type) {
      case CARD_TYPE.CODE:
        return <CodePalleteCard content={singlePost?.main_content} />;

      case CARD_TYPE.LATEX:
        return <SimpleEditor editor_content={singlePost?.main_content} isPost={true} />

      default:
        break;
    }
  };