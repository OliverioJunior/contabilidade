import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  placeholder?: string;
  id: string;
}

export function InputField({
  label,
  description,
  placeholder,
  id,
  ...props
}: InputFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} type={props?.type} placeholder={placeholder} {...props} />
      <FieldDescription className="text-xs mt-2 text-muted-foreground text-red-500">
        {description}
      </FieldDescription>
    </Field>
  );
}
