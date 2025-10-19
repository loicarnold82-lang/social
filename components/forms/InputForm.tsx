import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Eye, EyeClosed, EyeOffIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Control } from "react-hook-form";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export enum FormFieldType {
  PASSWORD = "password",
  Right = "RIGHT",
  INPUT = "input",
  TEXTAREA = "textarea",
  PHONE_INPUT = "phoneInput",
  CHECKBOX = "checkbox",
  DATE_PICKER = "datePicker",
  SELECT = "select",
  SKELETON = "skeleton",
}
interface CustomProps {
  control: Control<any>;
  name: string;
  label?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: React.ReactNode;
  type?: "password" | "text" | "email" | "search";
  renderSkeleton?: (field: any) => React.ReactNode;
  fieldType: FormFieldType;
}

const InputComponent = ({
  field,
  props,
}: {
  props: CustomProps;
  field: any;
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const { fieldType, type, placeholder } = props;

  switch (fieldType) {
    //===============================PASSWORD

    case FormFieldType.PASSWORD:
      return (
        <span className="flex items-center gap-2 bg-input/30 px-2 py-1  rounded-md border-[1px]  border-input">
          <FormControl>
            <input
              type={!isVisible ? "text" : type}
              placeholder={placeholder}
              {...field}
              className=" bg-transparent flex-1 outline-none placeholder:text-muted-foreground placeholder:text-sm py-1 border-0"
            />
          </FormControl>

          <span
            className={` ${type === "password" ? "block" : "hidden"}`}
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? (
              <Eye className="text-aora100 w-5 h-5" />
            ) : (
              <EyeOffIcon className="text-aora100  w-5 h-5" />
            )}
          </span>
        </span>
      );
    //===============================INPUT
    case FormFieldType.INPUT:
      return (
        <div className="flex items-center gap-2 ">
          <FormControl>
            <Input
              type={type}
              placeholder={placeholder}
              {...field}
              className="py-2"
            />
          </FormControl>
        </div>
      );
    //===============================TEXTAREA
    case FormFieldType.TEXTAREA:
      return (
        <div className="flex items-center gap-2 ">
          <FormControl>
            <Textarea
              type={type}
              placeholder={placeholder}
              {...field}
              rows={6}
              cols={5}
            />
          </FormControl>
        </div>
      );
    //===============================SELECT
    case FormFieldType.SELECT:
      return (
        <div className="flex items-center gap-2 ">
          <FormControl>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="bg-dark-400 w-full placeholder:text-dark-600 border-dark-500 h-11 focus:ring-0 focus:ring-offset-0 ">
                  <SelectValue placeholder={props.placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-dark-400  border-dark-500">
                {props.children}
              </SelectContent>
            </Select>
          </FormControl>
        </div>
      );
    //===============================SKELETON
    case FormFieldType.SKELETON:
      return props.renderSkeleton ? props.renderSkeleton(field) : null;

    default:
      break;
  }
};

const InputForm = (props: CustomProps) => {
  const { control, name, label } = props;
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className=" text-white/70 text-lg" >{label}</FormLabel>
          <InputComponent field={field} props={props} />
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputForm;
