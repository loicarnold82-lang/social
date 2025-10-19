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
import { useAuthActions } from "@convex-dev/auth/react";

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"form">) {
  const formSchema = z.object({
    email: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
    password: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
  });
 const { signIn } = useAuthActions();
  //const scopedT = useScopedI18n('btn-smt' as string)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const path = usePathname()
  console.log("this is the current path : ",path);
  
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
        className={cn("flex flex-col gap-6", className)}
        {...props}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-balance text-sm text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <div className="grid gap-6">
          <InputForm
            name="email"
            fieldType={FormFieldType.INPUT}
            placeholder="enter your email"
            control={form.control}
            label="Email"
            type="email"
          />
          <InputForm
            name="password"
            fieldType={FormFieldType.PASSWORD}
            placeholder="enter your password"
            control={form.control}
            label="Password"
            type="password"
          />
          <div className="grid gap-2">
            <div className="flex items-center">
              <div />
              <Link
                href="send-reset-email"
                className="ml-auto text-sm underline-offset-4 hover:underline"
              >
                Forgot your password?
              </Link>
            </div>
          </div>
         
          <CustomeButton
            text={"sign in"}
            type="submit"
            variant="secondary"
            isLoading={false}
            customeStyle="w-full hover:bg-aora100 bg-aora100/70 hover:cursor-pointer"
          />
          <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
            <span className="relative z-10 bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>

          <CustomeButton
            icon={github_svg}
            text="Login with GitHub"
            type="button"
            variant="secondary"
            action={() => {void signIn("github")}}
          />
        </div>
        <div className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/sign-up" className="underline underline-offset-4">
            Sign up
          </Link>
        </div>
      </form>
    </Form>
  );
}
