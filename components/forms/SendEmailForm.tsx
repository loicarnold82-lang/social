"use client";

import { GalleryVerticalEnd } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Form } from "../ui/form";
import { cn } from "@/lib/utils";
import InputForm, { FormFieldType } from "./InputForm";
import Link from "next/link";
import CustomeButton from "../general-components/CustomeButton";

export function SendEmailForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {


  const formSchema = z.object({
    email: z.string().email(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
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
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <Link
                  href="/sign-up"
                  className="underline cursor-pointer underline-offset-4"
                >
                  Sign up
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <InputForm
                name="email"
                fieldType={FormFieldType.PASSWORD}
                placeholder="m@example.com"
                control={form.control}
                label="Email"
                type="email"
              />
              <CustomeButton
                text={"send"}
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
