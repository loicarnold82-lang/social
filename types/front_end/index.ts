import { Id } from "@/convex/_generated/dataModel";

export type CardProps ={
    _id:Id<"posts">,
    header: string;
    description: string;
    type: "CODE" | "LATEX" | "TEXT" | "IMAGES" ;
    content: string;
    tags: string;
    className:string


}



export enum CARD_TYPE {
    MATHS= "MATHS",
    CODE="CODE",
    TEXT="TEXT",
    LATEX="LATEX"
    
}

