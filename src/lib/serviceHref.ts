export const HOME_SERVICE_SLUG = "gebaeudereinigung-berlin";

export function serviceHref(slug: string): string {
  return slug === HOME_SERVICE_SLUG ? "/" : `/leistungen/${slug}`;
}
