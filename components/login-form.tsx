"use client";

import { ArrowLeft, ArrowRight, GalleryVerticalEnd } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form } from "./ui/form";
import InputForm, { FormFieldType } from "./forms/InputForm";
import CustomeButton from "./general-components/CustomeButton";
import { usePathname } from "next/navigation";
import { SelectItem } from "./ui/select";
import { africanCountries, educationLevels } from "@/constatnts";

type Inputs = {
  name: string;
  fieldType: FormFieldType;
  placeholder: string;
  label: string;
  type: "search" | "text" | "email" | "password" | undefined;
  data: null | string[];
};
export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const formSchema = z.object({
    username: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
  });
  const pathname = usePathname();
  console.log("THIS IS THE PATHNAME :", pathname);

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  const inputs: Inputs[] = [
    {
      name: "username",
      fieldType: FormFieldType.INPUT,
      placeholder: "enter your username",
      label: "username",
      type: "text",
      data: null,
    },
    {
      name: "name",
      fieldType: FormFieldType.INPUT,
      placeholder: "enter your name",
      label: "name",
      type: "text",
      data: null,
    },
    {
      name: "about_you",
      fieldType: FormFieldType.TEXTAREA,
      placeholder: "tell us more about you",
      label: "about you",
      type: "text",
      data: null,
    },
   
    {
      name: "location",
      fieldType: FormFieldType.SELECT,
      placeholder: "where are you from",
      label: "location",
      type: "text",
      data: africanCountries,
    },
    {
      name: "education_level",
      fieldType: FormFieldType.SELECT,
      placeholder: "what's your current educational level",
      label: "education level",
      type: "text",
      data: educationLevels,
    },
    {
      name: "educational_position",
      fieldType: FormFieldType.SELECT,
      placeholder: "where are you from",
      label: "educational position",
      type: "text",
      data: ["student", "teacher", "researcher"],
    },    {
      name: "school",
      fieldType: FormFieldType.SELECT,
      placeholder: "where are you from",
      label: "school",
      type: "text",
      data: ["Gramma", "Technical", "Commercial", "University", "None", "Others"],
    },
    {
      name: "subjects",
      fieldType: FormFieldType.SELECT,
      placeholder: "where are you from",
      label: "subjects",
      type: "text",
      data: ["Student", "Teacher", "Researcher"],
    },

  ];

  const currentInputs = {
    profile: ["username", "name", "about_you"],
    sub_profile: ["location", "education_level", "educational_position"],
    final: ["subjects", "school"],
  };

  let forms: Inputs[] | undefined;

  if (pathname.includes("profile")) {
    forms = inputs.filter((i) => currentInputs.profile.includes(i.name));
  } else if (pathname.includes("information")) {
    forms = inputs.filter((i) => currentInputs.sub_profile.includes(i.name));
  } else if (pathname.includes("final")) {
    forms = inputs.filter((i) => currentInputs.final.includes(i.name));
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
                <div className="flex size-8 items-center justify-center rounded-md">
                  <GalleryVerticalEnd className="size-6" />
                </div>
                <span className="sr-only">Acme Inc.</span>
              </a>
              <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <a href="#" className="underline underline-offset-4">
                  Sign up
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              {forms?.map((input: Inputs, i) => {
                const { name, fieldType, placeholder, label, type, data } =
                  input;

                if (fieldType !== FormFieldType.SELECT) {
                  return (
                    <InputForm
                      key={i}
                      name={name}
                      fieldType={fieldType}
                      placeholder={placeholder}
                      control={form.control}
                      label={label}
                      type={type}
                    />
                  );
                } else if (fieldType === FormFieldType.SELECT) {
                  return (
                    <InputForm
                      fieldType={FormFieldType.SELECT}
                      control={form.control}
                      name={name}
                      label={label}
                      placeholder={placeholder}
                    >
                      {data &&
                        data.map((doctor, i) => (
                          <SelectItem  defaultValue={"none"} key={doctor} value={doctor}>
                           
                              <p>{doctor}</p>
                           
                          </SelectItem>
                        ))}
                    </InputForm>
                  );
                }
              })}

              <CustomeButton
                text={"sign in"}
                type="submit"
                variant="secondary"
                isLoading={false}
                customeStyle="w-full hover:bg-aora100 bg-aora100/70 hover:cursor-pointer"
              />
            </div>
            {/*<div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
              <span className="bg-background text-muted-foreground relative z-10 px-2">
                Or
              </span>
            </div>*/}
            <div className="flex items-center justify-between">
              <CustomeButton
                text={"Back"}
                type="button"
                variant={null}
                icon={<ArrowLeft />}
                isLoading={false}
              />

              <CustomeButton
                text={"Skip"}
                type="button"
                variant={null}
                icon={<ArrowRight />}
                isLoading={false}
              />
            </div>
          </div>
        </form>
      </Form>

      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
