import { CURRENT_DIALOGE, CURRENT_DIALOGE_ENTRIES, LEXICAL_EDITORE_PAGES } from "@/constatnts";
import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import PostForm from "../forms/PostForm";
import { SimpleEditor } from "../tiptap-templates/simple/simple-editor";
import FileUploader from "../general-components/FileUploader";
import { XIcon } from "lucide-react";
import CustomeButton from "../general-components/CustomeButton";
import EditorPanel from "@/app/(alt)/editore/_component/editore-pannel";
import { usePathname } from "next/navigation";

const PostDialoges = ({
  open,
  setOpen,
  currentDialoge,
  formData,
}: {
  open: boolean;
  setOpen: (p: boolean) => void;
  currentDialoge?: typeof CURRENT_DIALOGE.CODE | typeof CURRENT_DIALOGE.LATEX;
  formData?: string[];
}) => {

  const pathname = usePathname()
  return (
    <div>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="max-md:w-full py-0  max-md:h-[90%] h-[500px] w-[70%] ">
          <div className="w-full flex items-center justify-between">
             <div />
             <div onClick={()=> setOpen(false)} className="p-2 rounded-full hover:bg-gray-800 ">
              <XIcon className="text-white" />
             </div>
          </div>
             <SimpleEditor current_pages={pathname.includes("feed") ? LEXICAL_EDITORE_PAGES.FEED : LEXICAL_EDITORE_PAGES.CHAT} isPost={false} setOpen={setOpen} />
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default PostDialoges;
