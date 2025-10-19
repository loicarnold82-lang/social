import CodePalleteCard from '@/components/cards/codepallet-card';
import CommentComponent from '@/components/comp-536'
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { CARD_TYPE } from '@/types/front_end';
import React from 'react'
import { CurrentComponent } from '../../_component/current-component';
import { Id } from '@/convex/_generated/dataModel';
import { Textarea } from '@/components/textarea';
import PostDialoges from '@/components/floating-components/PostDialoges';

  let type = "LATEX"
const Post = async({params}:{params:Promise<{ post_id: Id<"posts"> }>}) => {
  const {post_id} = await params
  return (

    <div className='space-y-4 flex flex-col items-center '>
      <CurrentComponent post_id={post_id} />
      <CommentComponent/>
      
    </div>
  )
}

export default Post
