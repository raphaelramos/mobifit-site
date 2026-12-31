import { cookies, headers } from "next/headers";

export const SUPPORTED_LOCALES = ["en", "pt", "es"] as const;
export type SiteLocale = (typeof SUPPORTED_LOCALES)[number];
// The unprefixed site is the Portuguese (Brazil) version, which is the
// primary audience and the version search crawlers should see by default.
export const DEFAULT_LOCALE: SiteLocale = "pt";

type MessageBundle = {
  baseMessages: typeof import("../../messages/en.json");
  helpMessages: typeof import("../../messages/help/en.json");
  privacyMessages: typeof import("../../messages/privacy/en.json");
};

export function normalizeLocale(value?: string | null): SiteLocale | null {
  if (!value) {
    return null;
  }

  const locale = value.toLowerCase();

  if (SUPPORTED_LOCALES.includes(locale as SiteLocale)) {
    return locale as SiteLocale;
  }

  return null;
}

export function resolveLocaleFromValues(
  cookieLocale?: string | null,
  acceptLanguage?: string | null,
): SiteLocale {
  const normalizedCookieLocale = normalizeLocale(cookieLocale);

  if (normalizedCookieLocale) {
    return normalizedCookieLocale;
  }

  const preferredLocales = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...parameters] = entry.trim().split(";");
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));

      return {
        locale: normalizeLocale(tag?.split("-")[0]),
        quality: quality ? Number(quality.slice(2)) : 1,
      };
    })
    .filter((entry) => entry.locale && entry.quality > 0)
    .sort((left, right) => right.quality - left.quality);

  return preferredLocales[0]?.locale ?? DEFAULT_LOCALE;
}

export async function resolveRequestLocale() {
  const cookieStore = await cookies();
  const headersList = await headers();

  return resolveLocaleFromValues(
    cookieStore.get("locale")?.value,
    headersList.get("accept-language"),
  );
}

export async function loadMessageBundle(locale: SiteLocale): Promise<MessageBundle> {
  const [baseMessages, helpMessages, privacyMessages] = await Promise.all([
    import(`../../messages/${locale}.json`).then((module) => module.default),
    import(`../../messages/help/${locale}.json`).then((module) => module.default),
    import(`../../messages/privacy/${locale}.json`).then((module) => module.default),
  ]);

  return {
    baseMessages,
    helpMessages,
    privacyMessages,
  };
}
