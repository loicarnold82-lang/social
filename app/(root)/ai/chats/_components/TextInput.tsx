"use client"

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import InputForm, { FormFieldType } from "@/components/forms/InputForm";
import CustomeButton from "@/components/general-components/CustomeButton";

const TextInput = () => {
  const formSchema = z.object({
    query: z.string(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }
  return (
    <div className="w-full py-2">
      <Form {...form}>
        <form className="flex gap-2 items-center "  onSubmit={form.handleSubmit(onSubmit)}>
          <InputForm
            name="query"
            fieldType={FormFieldType.INPUT}
            placeholder="m@example.com"
            control={form.control}
            type="text"
            
          />

          <CustomeButton
            text="submite"
            type="submit"
            variant="secondary"
            customeStyle="w-36"
          />
        </form>
      </Form>
    </div>
  );
};

export default TextInput;
