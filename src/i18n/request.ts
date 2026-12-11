import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  // An explicit locale (e.g. `getTranslations({ locale })`) wins over the [locale] segment
  const currentLocale = locale ?? (await rootLocale());
  if (!hasLocale(routing.locales, currentLocale)) notFound();

  return {
    locale: currentLocale,
    messages: (await import(`@messages/${currentLocale}.json`)).default,
  };
});
