"use client";

import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import { ICONS, type IconSrc } from "@/shared/constants/icon";
import Icon from "./icon";
import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import {
  OtpInput,
  type OtpInputProps,
  type OtpInputRef,
} from "@/shared/ui/otp-input";

type InputType = "text" | "email" | "number" | "password" | "otp";

type BaseInputProps = Omit<InputPrimitive.Props, "type" | "children"> & {
  label?: string;
  showLabel?: boolean;
  error?: string;
  disabled?: boolean;
  required?: boolean;
};

type StandardInputProps = Omit<BaseInputProps, "ref"> & {
  type?: Exclude<InputType, "otp">;
  icon?: IconSrc;
  ref?: React.Ref<HTMLInputElement>;
};

type InputProps = StandardInputProps | OtpInputProps;

function Input(props: OtpInputProps): React.JSX.Element;
function Input(props: StandardInputProps): React.JSX.Element;
function Input(props: InputProps): React.JSX.Element {
  if (props.type === "otp") {
    return <OtpInput {...props} />;
  }

  return <StandardInput {...props} />;
}

function StandardInput({
  className,
  type = "text",
  label,
  showLabel = false,
  error,
  icon,
  disabled,
  id,
  ref,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: StandardInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [ariaDescribedBy, errorId].filter(Boolean).join(" ");
  const isPassword = type === "password";
  const [showPassword, setShowPassword] = React.useState(false);
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <Field data-invalid={error ? "true" : undefined}>
      {label && (
        <FieldLabel
          htmlFor={inputId}
          className={
            showLabel ? "w-full justify-center text-center" : "sr-only"
          }
        >
          {label}
        </FieldLabel>
      )}
      <div className="relative w-full" data-slot="input-control">
        {icon && (
          <Icon
            icon={icon}
            className="text-text-muted dark:text-text-secondary-fade pointer-events-none absolute inset-s-3 top-1/2 size-5 -translate-y-1/2 bg-current"
          />
        )}
        <InputPrimitive
          id={inputId}
          type={inputType}
          ref={ref as React.Ref<HTMLElement>}
          disabled={disabled}
          data-slot="input"
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy || undefined}
          className={cn(
            `dark:border-border-soft border-border-secondary placeholder:text-text-muted dark:placeholder:text-text-secondary-fade focus-visible:border-ring focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 h-8 min-h-12 w-full min-w-0 rounded-xl border bg-transparent py-1 text-base text-black transition-colors outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm dark:text-white ${icon ? "ps-10 pe-3" : "px-3"}`,
            className,
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-controls={inputId}
            aria-pressed={showPassword}
            data-slot="input-password-toggle"
            className="text-text-muted hover:text-text-plain focus-visible:ring-ring/50 absolute inset-e-3 top-1/2 grid size-5 -translate-y-1/2 cursor-pointer place-items-center rounded-sm outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50"
          >
            <span
              aria-hidden="true"
              className="size-5 bg-current"
              style={{ mask: `url(${ICONS.eye}) center / contain no-repeat` }}
            />
          </button>
        )}
      </div>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
}

export { Input };
export type { InputProps, InputType, OtpInputRef };
