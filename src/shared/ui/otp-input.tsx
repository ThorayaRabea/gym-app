"use client";

import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import { Field, FieldError, FieldLabel } from "@/shared/ui/field";

const OTP_LENGTH = 6;

/**
 * Removes non-digits and truncates the result to `OTP_LENGTH`.
 *
 * @param value - Raw OTP input string.
 * @returns Sanitized numeric OTP string.
 */
function sanitizeOtp(value: string) {
  return value.replace(/\D/g, "").slice(0, OTP_LENGTH);
}

type OtpInputProps = Omit<
  InputPrimitive.Props,
  | "type"
  | "children"
  | "ref"
  | "value"
  | "defaultValue"
  | "onChange"
  | "onValueChange"
  | "onBlur"
  | "placeholder"
  | "maxLength"
  | "minLength"
  | "pattern"
  | "inputMode"
> & {
  type: "otp";
  label?: string;
  showLabel?: boolean;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void; // onChange is redefined to pass the sanitized string instead of a change event
  onBlur?: React.FocusEventHandler<HTMLDivElement>; // Fires on group blur rather than per-slot blur.
  ref?: React.Ref<OtpInputRef>;
  className?: string;
};

type OtpInputRef = {
  focus: (options?: FocusOptions) => void;
  blur: () => void;
};

function OtpInput({
  className,
  label,
  showLabel = false,
  error,
  disabled,
  required,
  readOnly,
  autoFocus,
  form,
  id,
  name,
  value,
  defaultValue,
  onChange,
  onBlur,
  ref,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: OtpInputProps) {
  const generatedId = React.useId();
  const baseId = id ?? generatedId;
  const labelId = `${baseId}-label`;
  const errorId = error ? `${baseId}-error` : undefined;
  const describedBy = [ariaDescribedBy, errorId].filter(Boolean).join(" ");
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState(() =>
    sanitizeOtp(defaultValue ?? ""),
  );
  const code = isControlled ? sanitizeOtp(value ?? "") : internalValue;
  const [activeIndex, setActiveIndex] = React.useState(0);
  const slotRefs = React.useRef<Array<HTMLInputElement | null>>([]); // stores the six DOM nodes

  /** Focuses the slot at `index`, clamps the index to range, and optionally selects its current value. */
  const focusSlot = React.useCallback(
    (index: number, options?: FocusOptions) => {
      const clamped = Math.max(0, Math.min(OTP_LENGTH - 1, index));
      setActiveIndex(clamped);

      requestAnimationFrame(() => {
        const slot = slotRefs.current[clamped];
        slot?.focus(options);
        slot?.select();
      });
    },
    [],
  );

  /** Blurs the current focused slot if one is active. */
  const blurSlot = (index: number) => {
    requestAnimationFrame(() => {
      slotRefs.current[index]?.blur();
    });
  };

  /** Moves focus to the next slot, or blurs the group when at the last slot. */
  const advanceOrBlur = (currentIndex: number, nextLength: number) => {
    const isLastBox = currentIndex >= OTP_LENGTH - 1;
    if (nextLength >= OTP_LENGTH && isLastBox) {
      blurSlot(OTP_LENGTH - 1);
      return;
    }
    focusSlot(currentIndex + 1);
  };

  const updateCode = (next: string) => {
    const sanitized = sanitizeOtp(next);
    if (!isControlled) setInternalValue(sanitized);
    onChange?.(sanitized);
  };

  React.useImperativeHandle(
    ref,
    () => ({
      focus: (options?: FocusOptions) => {
        if (disabled) return;
        focusSlot(code.length < OTP_LENGTH ? code.length : 0, options);
      },
      blur: () => {
        slotRefs.current.forEach((slot) => {
          if (slot && document.activeElement === slot) slot.blur();
        });
      },
    }),
    [code, disabled, focusSlot],
  );

  React.useEffect(() => {
    const firstSlot = slotRefs.current[0];
    if (!firstSlot) return;
    firstSlot.setCustomValidity(
      required && code.length < OTP_LENGTH
        ? "Please enter the complete 6-digit code."
        : "",
    );
  }, [code, required]);

  const handleChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const nativeEvent = event.nativeEvent as InputEvent;
    if (nativeEvent.isComposing) return;

    const raw = event.target.value;
    const digits = sanitizeOtp(raw);
    if (!digits) {
      updateCode(code.slice(0, index) + code.slice(index + 1));
      return;
    }

    if (digits.length > 1) {
      const next = (code.slice(0, index) + digits).slice(0, OTP_LENGTH);
      updateCode(next);
      const lastTouched = Math.min(index + digits.length - 1, OTP_LENGTH - 1);
      advanceOrBlur(lastTouched, next.length);
      return;
    }

    const digit = digits[digits.length - 1];
    const next = (code.slice(0, index) + digit + code.slice(index + 1)).slice(
      0,
      OTP_LENGTH,
    );
    updateCode(next);
    advanceOrBlur(index, next.length);
  };

  // handles Backspace, Delete, arrows, Home and End. It blocks non-digit characters, but it lets shortcuts through.
  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.nativeEvent.isComposing || event.key === "Process") return;
    if (event.key === "Backspace") {
      event.preventDefault();
      if (readOnly) return;
      if (code[index]) {
        updateCode(code.slice(0, index) + code.slice(index + 1));
        focusSlot(index > 0 ? index - 1 : 0);
      } else if (index > 0) {
        const previous = index - 1;
        if (code[previous]) {
          updateCode(code.slice(0, previous) + code.slice(previous + 1));
        }
        focusSlot(previous);
      }
      return;
    }

    if (event.key === "Delete") {
      event.preventDefault();
      if (!readOnly && code[index]) {
        updateCode(code.slice(0, index) + code.slice(index + 1));
      }
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusSlot(index - 1);
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusSlot(index + 1);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusSlot(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusSlot(OTP_LENGTH - 1);
      return;
    }

    if (
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !/^\d$/.test(event.key)
    ) {
      event.preventDefault();
    }
  };

  const handlePaste = (
    index: number,
    event: React.ClipboardEvent<HTMLInputElement>,
  ) => {
    if (disabled || readOnly) return;
    const pasted = sanitizeOtp(event.clipboardData.getData("text"));
    if (!pasted) return;
    event.preventDefault();

    if (pasted.length >= OTP_LENGTH) {
      updateCode(pasted);
      blurSlot(OTP_LENGTH - 1);
      return;
    }

    const next = (
      code.slice(0, index) +
      pasted +
      code.slice(index + pasted.length)
    ).slice(0, OTP_LENGTH);
    updateCode(next);
    const lastTouched = Math.min(index + pasted.length - 1, OTP_LENGTH - 1);
    advanceOrBlur(lastTouched, next.length);
  };

  const handleFocus = (index: number) => {
    if (index > code.length) {
      focusSlot(code.length);
      return;
    }
    setActiveIndex(index);
    slotRefs.current[index]?.select();
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
      return;
    }
    onBlur?.(event);
  };

  return (
    <Field data-invalid={error ? "true" : undefined}>
      {label && (
        <FieldLabel
          id={labelId}
          htmlFor={baseId}
          className={
            showLabel ? "w-full justify-center text-center" : "sr-only"
          }
        >
          {label}
        </FieldLabel>
      )}
      <div
        role="group"
        dir="ltr"
        data-slot="otp"
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy || undefined}
        onBlur={handleBlur}
        className={cn("grid w-full grid-cols-6 gap-4", className)}
      >
        {Array.from({ length: OTP_LENGTH }, (_, index) => {
          const digit = code[index] ?? "";
          const filled = Boolean(digit);

          return (
            <InputPrimitive
              key={index}
              ref={(node) => {
                slotRefs.current[index] = node as HTMLInputElement | null;
              }}
              id={index === 0 ? baseId : `${baseId}-slot-${index}`}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              autoComplete={index === 0 ? "one-time-code" : "off"} // With `"one-time-code"` on the first slot: Browsers recognize a verification code and can suggest SMS/email autofill.
              autoFocus={index === 0 ? autoFocus : undefined}
              form={form}
              required={index === 0 ? required : undefined}
              readOnly={readOnly}
              disabled={disabled}
              value={digit}
              tabIndex={index === activeIndex ? 0 : -1} // Only the slot at activeIndex is in the Tab order; the others are skipped by Tab (still clickable or focusable via code/arrows).
              aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
              aria-invalid={error ? true : ariaInvalid}
              aria-required={required || undefined}
              aria-describedby={describedBy || undefined}
              data-slot="otp-slot"
              data-filled={filled ? "true" : "false"}
              onChange={(event) => handleChange(index, event)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={(event) => handlePaste(index, event)}
              onFocus={() => handleFocus(index)}
              className={cn(
                "text-text-plain h-12 w-full min-w-0 appearance-none rounded-none border-0 border-b-2 bg-transparent p-0 text-center text-3xl leading-none font-semibold caret-transparent transition-colors outline-none placeholder:text-transparent disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                error
                  ? "border-border-danger focus:border-border-danger"
                  : filled
                    ? "border-border-primary focus:border-border-primary"
                    : "focus:border-border-primary border-black dark:border-white",
                "focus:border-b-[3px]",
              )}
            />
          );
        })}
      </div>
      {name && (
        // Hidden input with `name={name}` so native forms/FormData receive the combined code.
        <input type="hidden" name={name} value={code} disabled={disabled} />
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
}

export { OtpInput };
export type { OtpInputProps, OtpInputRef };
