import { getTranslations } from "next-intl/server";
import React from "react";

export default async function Register() {
  const t = await getTranslations("auth");

  return <h1>{t("register")}</h1>;
}
