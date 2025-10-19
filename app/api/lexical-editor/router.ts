import { LEXICAL_EDITORE_PAGES } from "@/constatnts";
import { Id } from "@/convex/_generated/dataModel";
import { useMutationHandler } from "@/hooks/use-mutation-handler";
import { toast } from "sonner";

type RequestData = {
  editor_content:any,
   current_page:keyof typeof LEXICAL_EDITORE_PAGES , 
   api:string, user_id:Id<"users">, 
   converstion_id:Id<"conversations">
};
export default async function POST(req: Request, res: Response) {
  //const user = useQuery(api.user.currentUser);
  const { editor_content, current_page , api, user_id, converstion_id}:Partial<RequestData> = await req.json();
  const { mutate, state: isLoading } = useMutationHandler(
    api
  );

  switch (current_page as keyof typeof LEXICAL_EDITORE_PAGES) {
    case LEXICAL_EDITORE_PAGES.FEED:
      try {
        let post = await mutate({
          main_content: editor_content,
          content_type: "LATEX",
          user_id: user_id,
        });

        if (!post) {
          toast.error("faild to upload post");
        }
        
        toast.success("success");
        return post
      } catch (error) {
        console.log(error);
      }
    case LEXICAL_EDITORE_PAGES.CHAT:
      try {
        let send = await mutate({
          conversationId: converstion_id,
          type: "LATEX",
          content: editor_content,
        });
        
        if (!send) {
          toast.error("faild to upload message");
        }
        
        toast.success("success");
        return send
      } catch (error) {
        console.log(error);
      
  }
}}
