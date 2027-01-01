"use client";

import * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { UserRound } from "lucide-react";
import { cn } from "cn";

type AvatarSize = "default" | "sm" | "lg";

function Avatar({
  className,
  size = "default",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: AvatarSize;
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex shrink-0 rounded-full select-none",
        "size-11.75",
        "data-[size=sm]:size-6",
        "data-[size=lg]:size-10",
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("size-full rounded-full object-cover", className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  children,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center",
        "bg-bg-primary text-ink-170 rounded-full text-lg font-bold",
        className,
      )}
      {...props}
    >
      {children ?? (
        <UserRound
          aria-hidden="true"
          className={cn(
            "size-6",
            "group-data-[size=sm]/avatar:size-4",
            "group-data-[size=lg]/avatar:size-6",
          )}
          strokeWidth={2.5}
        />
      )}
    </AvatarPrimitive.Fallback>
  );
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10",
        "inline-flex items-center justify-center",
        "bg-bg-primary text-ink-170 rounded-full",
        "ring-background ring-2 select-none",
        "size-2.5",
        "group-data-[size=sm]/avatar:size-2",
        "group-data-[size=lg]/avatar:size-3",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2",
        "*:data-[slot=avatar]:ring-2",
        "*:data-[slot=avatar]:ring-background",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-11.75 shrink-0",
        "items-center justify-center rounded-full",
        "bg-bg-muted text-text-muted text-sm",
        "ring-background ring-2",
        "group-has-data-[size=lg]/avatar-group:size-10",
        "group-has-data-[size=sm]/avatar-group:size-6",
        className,
      )}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
};
