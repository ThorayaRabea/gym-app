"use client";

import { Link } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/lib/constants/routes";
import { cn } from "@/shared/lib/utils";
import { ArrowUpRight, User } from "lucide-react";
import { useTranslations } from "next-intl";

interface NavbarActionsProps {
  isAuthenticated: boolean;
  layout?: "row" | "column";
  onAction?: () => void;
}

interface AuthActionPillProps {
  href: string;
  label: string;
  variant: "solid" | "outline";
  onClick?: () => void;
}

function AuthActionPill({
  href,
  label,
  variant,
  onClick,
}: AuthActionPillProps) {
  const isSolid = variant === "solid";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex h-10 items-center rounded-full ps-5 pe-12 text-xs font-extrabold tracking-wider uppercase transition-all",
        isSolid
          ? "bg-primary hover:bg-primary-hover text-white"
          : "border-primary text-primary hover:bg-primary/10 border bg-transparent",
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="bg-primary group-hover:bg-primary-hover absolute -inset-e-1 inline-flex size-10 items-center justify-center rounded-full border-2 border-white text-white transition-transform group-hover:scale-105"
      >
        <ArrowUpRight className="size-4 rtl:-scale-x-100" />
      </span>
    </Link>
  );
}

export function ProfileIconButton({ onClick }: { onClick?: () => void }) {
  const t = useTranslations("navbar");

  return (
    <Link
      href={APP_ROUTES.LOGIN}
      onClick={onClick}
      aria-label={t("userProfile")}
      className="bg-primary hover:bg-primary-hover inline-flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors md:size-11"
    >
      <User className="size-5" aria-hidden="true" />
    </Link>
  );
}

export function NavbarActions({
  isAuthenticated,
  layout = "row",
  onAction,
}: NavbarActionsProps) {
  const t = useTranslations("navbar");

  if (isAuthenticated) {
    return <ProfileIconButton onClick={onAction} />;
  }

  return (
    <div
      className={cn(
        "flex items-center gap-4",
        layout === "column" && "flex-col items-stretch",
      )}
    >
      <AuthActionPill
        href={APP_ROUTES.LOGIN}
        label={t("login")}
        variant="solid"
        onClick={onAction}
      />
      <AuthActionPill
        href={APP_ROUTES.SIGN_UP}
        label={t("signUp")}
        variant="outline"
        onClick={onAction}
      />
    </div>
  );
}
