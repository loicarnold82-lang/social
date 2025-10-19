"use client";

import { GalleryVerticalEnd } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Form } from "../ui/form";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import InputForm, { FormFieldType } from "./InputForm";
import CustomeButton from "../general-components/CustomeButton";

export function ResetPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {

  const formSchema = z.object({
    confirm: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
    password: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      confirm: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2">
              <a
                href="#"
                className="flex flex-col items-center gap-2 font-medium"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md">
                  <GalleryVerticalEnd className="size-6" />
                </div>
                <span className="sr-only">Acme Inc.</span>
              </a>
              <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <InputForm
                name="password"
                fieldType={FormFieldType.PASSWORD}
                placeholder="enter new password"
                control={form.control}
                label="Password"
                type="password"
              />

              <InputForm
                name="confirm"
                fieldType={FormFieldType.PASSWORD}
                placeholder="confirm new password"
                control={form.control}
                label="Confirm Password"
                type="password"
              />

              <CustomeButton
                text={"reset"}
                type="submit"
                variant="secondary"
                isLoading={true}
                customeStyle=" hover:bg-aora100 bg-aora100/70 hover:cursor-pointer"
              />
            </div>
          </div>
        </form>
      </Form>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary  ">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
