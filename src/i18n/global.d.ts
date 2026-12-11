import type messages from "@messages/en.json";
import type { formats } from "@/i18n/request";
import type { routing } from "@/i18n/routing";

declare module "next-intl" {
  interface AppConfig {
    Formats: typeof formats;
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
