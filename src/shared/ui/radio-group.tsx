"use client";

import * as React from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const radioGroupVariants = cva("flex w-full flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      orange: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const radioGroupItemVariants = cva(
  [
    "group/radio-group-item relative flex h-12 w-full",
    "items-center justify-between gap-2",
    "cursor-pointer rounded-xl border",
    "bg-bg-dim-faint backdrop-blur-xs",
    "px-4 py-2",
    "font-baloo text-sm font-bold",
    "transition-colors",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default: "border-border-secondary text-text-muted",
        orange: [
          "border-border-secondary text-text-muted",
          "data-checked:border-border-primary data-checked:text-text-primary",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type RadioGroupVariant = VariantProps<typeof radioGroupVariants>["variant"];

const RadioGroupContext = React.createContext<RadioGroupVariant>("default");

type RadioGroupProps = RadioGroupPrimitive.Props &
  VariantProps<typeof radioGroupVariants>;

type RadioGroupItemProps = RadioPrimitive.Root.Props;

function RadioGroup({
  className,
  variant = "default",
  ...props
}: RadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={variant}>
      <RadioGroupPrimitive
        data-slot="radio-group"
        className={cn(radioGroupVariants({ variant }), className)}
        {...props}
      />
    </RadioGroupContext.Provider>
  );
}

function RadioGroupItem({
  className,
  children,
  ...props
}: RadioGroupItemProps) {
  const variant = React.useContext(RadioGroupContext);

  const isOrange = variant === "orange";

  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(radioGroupItemVariants({ variant }), className)}
      {...props}
    >
      <span>{children}</span>

      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center",
          "border-border-secondary rounded-full border-2",
          isOrange &&
            "group-data-checked/radio-group-item:border-border-primary",
        )}
      >
        <RadioPrimitive.Indicator
          data-slot="radio-group-indicator"
          className={cn(
            "bg-bg-inverse size-3 rounded-full",
            isOrange && "group-data-checked/radio-group-item:bg-bg-primary",
          )}
        />
      </span>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
