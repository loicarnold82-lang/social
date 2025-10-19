"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import CustomeButton from "../general-components/CustomeButton";
import { apple_svg, google_svg } from "../../constatnts/icons";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Form } from "../ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import InputForm, { FormFieldType } from "./InputForm";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, signInSocial, signUp } from "@/lib/auth-actions/actions";
import { useState } from "react";


export function SignUpForm({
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
    username: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      name:""
    },
  });
   const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
    const [isSignIn, setIsSignIn] = useState(false);

    const handleSocialAuth = async (provider: "google" | "github") => {
    setIsLoading(true);
    setError("");

    try {
      await signInSocial(provider);
    } catch (err) {
      setError(
        `Error authenticating with ${provider}: ${
          err instanceof Error ? err.message : "Unknown error"
        }`
      );
    } finally {
      setIsLoading(false);
    }
  };



  // 2. Define a submit handler.
 async function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
        setIsLoading(true);
    setError("");
const {email, password,name} = values
    try {
      if (isSignIn) {
        const result = await signIn(email, password);
        if (!result.user) {
          setError("Invalid email or password");
        }
      } else {
        const result = await signUp(email, password, name);
        if (!result.user) {
          setError("Failed to create account");
        }
      }
    } catch (err) {
      setError(
        `Authentication error: ${
          err instanceof Error ? err.message : "Unknown error"
        }`
      );
    } finally {
      setIsLoading(false);
    }
  }

 
  return (
    <div>
      <Card className="border-0 bg-transparent shadow-none ring-0 w-full p-0">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            sign-up with your Apple or Google account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className={cn("flex flex-col gap-6", className)}
              {...props}
            >
              <div className="grid gap-6">
                <div className="flex flex-col gap-4">
                  <CustomeButton
                    icon={apple_svg}
                    text="sign-up with Github"
                    type="button"
                    variant="secondary"
                    action={() => handleSocialAuth("github")}
                  />

                  <CustomeButton
                    img="/assets/images/google-icon.png"
                    text="sign-up with Google"
                    type="button"
                    variant="secondary"
                    action={() => handleSocialAuth("google")}
                  />
                </div>
                <div className="relative   text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                  <span className="relative z-10 bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
                <div className="grid gap-6">
                  <InputForm
                    name="name"
                    fieldType={FormFieldType.INPUT}
                    placeholder="enter your username"
                    control={form.control}
                    label="username"
                    type="text"
                  />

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

                  <Button type="submit" className="" >
                    Submite
                  </Button>
                </div>
                <div className="text-center text-sm">
                  Don&apos;t have an account?{" "}
                  <Link href="sign-in" className="underline underline-offset-4">
                    Sign in
                  </Link>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary  ">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
