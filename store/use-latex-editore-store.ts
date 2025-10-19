import { Doc } from "@/convex/_generated/dataModel";
import { Editor } from "@tiptap/react";
import { create } from "zustand";

interface LatexEditore {
  open:boolean,
  editor:Editor | null,
  runCode: (p: {
    editor_content: string;
    current_page: string;
    api: string;
    user_id: string;
    converstion_id: string;
  }) => Doc<"posts" | "messages">;
}

export const useLatexEditorStore = create<LatexEditore>((set) => {
  //  const initialState = getInitialState();

  return {
    open: false,
    editor: null,
    setOpen:()=>{
        set(()=> ({open:true}))
    },
    runCode: async () => {
      const uploadData = {
        editor_content: "",
        current_page: "",
        api: "",
        user_id: "",
        converstion_id: "",
      };
      const response = await fetch("/api/latex-editor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(uploadData),
      });

      const data = await response.json();

      console.log("data back from piston:", data);
    },
  };
});
