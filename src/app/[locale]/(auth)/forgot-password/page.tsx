import { getTranslations } from "next-intl/server";
import React from "react";

export default async function ForgotPassword() {
  const t = await getTranslations("auth");

  return <h1>{t("forget-password")}</h1>;
}
