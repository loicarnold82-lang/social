"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Form } from "../ui/form";
import InputForm, { FormFieldType } from "./InputForm";
import CustomeButton from "../general-components/CustomeButton";
import { github_svg } from "@/constatnts/icons";
import { usePathname } from "next/navigation";
import FileUploader from "../general-components/FileUploader";

export default function PostForm({ inputs }: { inputs: string[] }) {
  const formSchema = z.object({
    email: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
    password: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
  });

  //const scopedT = useScopedI18n('btn-smt' as string)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const path = usePathname();
  console.log("this is the current path : ", path);

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={` flex flex-col gap-6`}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-balance text-sm text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <div className="grid gap-6">

           <InputForm
            name="cation"
            fieldType={FormFieldType.TEXTAREA}
            placeholder="title"
            control={form.control}
            label="Title"
            type="text"
          />

          <InputForm
            name="cation"
            fieldType={FormFieldType.TEXTAREA}
            placeholder="tell use what's on your mind"
            control={form.control}
            label="Caption"
            type="text"
          />
         
         <FileUploader/>
          <div className="flex items-center w-full justify-between px-3">
            <CustomeButton
              text={"submite"}
              type="submit"
              variant="secondary"
              isLoading={false}
              customeStyle=" hover:bg-aora100 bg-aora100/70 hover:cursor-pointer"
            />

            <CustomeButton
              text={"submit"}
              type="submit"
              variant="secondary"
              isLoading={false}
              customeStyle=" hover:bg-aora100 bg-aora100/70 hover:cursor-pointer"
            />
          </div>
        </div>
      </form>
    </Form>
  );
}
