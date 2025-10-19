

import React from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "../ui/button";
import { FaCirclePlus } from "react-icons/fa6";
import { SimpleEditor } from "../tiptap-templates/simple/simple-editor";

const DrawerComponent = ({open,setOpen}:{open:boolean,setOpen:(p:boolean)=> void }) => {
  return (
    <main>
      <Drawer open={open} onOpenChange={setOpen} >
        
        <DrawerContent className="h-[100%] ">
          {/*<DrawerHeader>
            <DrawerTitle>Are you absolutely sure?</DrawerTitle>
            <DrawerDescription>This action cannot be undone.</DrawerDescription>
          </DrawerHeader>*/}
          <SimpleEditor/>
         {/* <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>*/}
        </DrawerContent>
      </Drawer>
    </main>
  );
};

export default DrawerComponent;
