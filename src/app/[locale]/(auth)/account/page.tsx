import { getTranslations } from "next-intl/server";
import React from "react";

export default async function Account() {
  const t = await getTranslations("auth");

  return <h1>{t("account")}</h1>;
}
